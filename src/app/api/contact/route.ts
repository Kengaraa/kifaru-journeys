import { contactTopics, labelFor } from "@/data/enquiry-options";
import { handleFormPost } from "@/lib/form-handler";
import { contactSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return handleFormPost({
    request,
    schema: contactSchema,
    kind: "contact",
    compose: (d, reference) => ({
      subject: `Website message ${reference}: ${labelFor(contactTopics, d.topic)}`,
      replyTo: d.email,
      text: [
        `New website message (${reference})`,
        "",
        `Name: ${d.fullName}`,
        `Email: ${d.email}`,
        `Phone: ${d.phone || "(not given)"}`,
        `Topic: ${labelFor(contactTopics, d.topic)}`,
        "",
        d.message,
      ].join("\n"),
    }),
  });
}
