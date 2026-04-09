import { serve } from "https://deno.land/std@0.177.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { contacts, message, channel, campaignName } = await req.json();

    if (!contacts?.length || !message || !channel || !campaignName) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: contacts, message, channel, campaignName" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const TWILIO_ACCOUNT_SID     = Deno.env.get("TWILIO_ACCOUNT_SID");
    const TWILIO_AUTH_TOKEN      = Deno.env.get("TWILIO_AUTH_TOKEN");
    const TWILIO_FROM_NUMBER     = Deno.env.get("TWILIO_FROM_NUMBER");
    const TWILIO_WHATSAPP_NUMBER = Deno.env.get("TWILIO_WHATSAPP_NUMBER");

    const results: { contact: string; channel: string; status: string }[] = [];

    if (TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN && TWILIO_FROM_NUMBER) {
      const twilioUrl  = `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`;
      const authHeader = "Basic " + btoa(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`);

      for (const contact of contacts) {
        const to = contact.phone.startsWith("+") ? contact.phone : `+${contact.phone}`;

        if (channel === "sms" || channel === "both") {
          const body = new URLSearchParams({ To: to, From: TWILIO_FROM_NUMBER, Body: message });
          const res  = await fetch(twilioUrl, {
            method:  "POST",
            headers: { Authorization: authHeader, "Content-Type": "application/x-www-form-urlencoded" },
            body,
          });
          results.push({ contact: contact.phone, channel: "sms", status: res.ok ? "sent" : "failed" });
        }

        if ((channel === "whatsapp" || channel === "both") && TWILIO_WHATSAPP_NUMBER) {
          const body = new URLSearchParams({
            To:   `whatsapp:${to}`,
            From: `whatsapp:${TWILIO_WHATSAPP_NUMBER}`,
            Body: message,
          });
          const res = await fetch(twilioUrl, {
            method:  "POST",
            headers: { Authorization: authHeader, "Content-Type": "application/x-www-form-urlencoded" },
            body,
          });
          results.push({ contact: contact.phone, channel: "whatsapp", status: res.ok ? "sent" : "failed" });
        }
      }
    } else {
      // Twilio not yet configured — log campaign to DB only
      contacts.forEach((c: { phone: string }) => {
        results.push({ contact: c.phone, channel, status: "logged-only" });
      });
    }

    // Log campaign to the database
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { error: dbError } = await supabase.from("campaigns").insert({
      name:          campaignName,
      message,
      channel,
      contact_count: contacts.length,
    });

    if (dbError) console.error("DB insert error:", dbError);

    return new Response(
      JSON.stringify({ success: true, results }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
