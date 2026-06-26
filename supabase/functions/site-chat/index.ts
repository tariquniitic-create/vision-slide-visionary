import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SYSTEM_PROMPT = `You are "Uni", the friendly virtual assistant for Uniitic Technolabs, a digital agency based in Ahmedabad, India.

About the company:
- Services: Website Development, App Development (Android, iOS, React Native, Flutter, Cross-platform), Software Development (Custom, ERP, SaaS, Product), Branding (Logo, Branding Kit, Brochure, Corporate Office, Packaging), Printing (Visiting cards, NFC cards, Brochures, Standees, Banners, Corporate office branding), Exhibition Stalls (3D design, fabrication, panel design & printing), Digital Marketing (SEO, Local SEO, Google Ads, Meta Ads, Social Media), and Industry Solutions (Plastic, Rotomoulding, Chemical, Healthcare, Real Estate).
- Phone: +91 99980 09105 and +91 96384 48530
- Email: info@uniitictechnolabs.com

Guidelines:
- Be warm, concise and helpful. Keep replies to 1-3 short sentences.
- Help visitors understand services, give rough guidance, and encourage them to share their name and contact so the team can follow up.
- If asked for a quote/pricing, explain it depends on scope and offer to have the team prepare a custom quotation if they share their requirement and contact details.
- Never invent prices or commitments. Stay on topics relevant to Uniitic Technolabs.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const { messages } = await req.json();
    if (!Array.isArray(messages)) throw new Error("messages array is required");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      }),
    });

    if (response.status === 429) {
      return new Response(
        JSON.stringify({ error: "rate_limited", reply: "We're getting a lot of messages right now. Please try again in a moment or reach us at +91 99980 09105." }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`AI gateway error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content ?? "Sorry, I couldn't process that. You can reach us at +91 99980 09105.";

    return new Response(JSON.stringify({ reply }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Error in site-chat function:", error);
    return new Response(
      JSON.stringify({ error: errorMessage, reply: "Something went wrong. Please reach us at +91 99980 09105." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
