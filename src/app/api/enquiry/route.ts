import { accommodationOptions, budgetOptions, destinationOptions, labelFor, safariStyleOptions } from "@/data/enquiry-options";
import { handleFormPost } from "@/lib/form-handler";
import { enquirySchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return handleFormPost({
    request,
    schema: enquirySchema,
    kind: "enquiry",
    compose: (d, reference) => ({
      subject: `Safari enquiry ${reference}: ${d.fullName}`,
      replyTo: d.email,
      text: [
        `New safari enquiry (${reference})`,
        "",
        `Name: ${d.fullName}`,
        `Email: ${d.email}`,
        `Phone / WhatsApp: ${d.phone}`,
        "",
        `Destinations: ${d.destinations.map((v) => labelFor(destinationOptions, v)).join(", ")}`,
        `Safari style: ${labelFor(safariStyleOptions, d.safariType)}`,
        d.safariSlug ? `Enquiring about package: ${d.safariSlug}` : "",
        `Start date: ${d.startDate}${d.datesFlexible ? " (flexible)" : ""}`,
        `Travellers: ${d.adults} adult(s), ${d.children} child(ren)`,
        `Trip length: ${d.days} days`,
        `Accommodation: ${labelFor(accommodationOptions, d.accommodation)}`,
        `Budget per person: ${labelFor(budgetOptions, d.budget)}`,
        "",
        "Additional requests:",
        d.message || "(none)",
      ]
        .filter((line, index, all) => line !== "" || all[index - 1] !== "")
        .join("\n"),
    }),
  });
}
