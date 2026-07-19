import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-hot-toast";
import api from "../../api/client";
import { contactSchema } from "../../validators/contact.validator";
import Button from "../ui/Button";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: zodResolver(contactSchema) });
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (data) => {
    setSubmitting(true);

    try {
      await api.post("/contact", data);
      toast.success("Message received. I will reply soon.");
      reset();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to send message");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div>
        <input
          className="field-input"
          placeholder="Your name"
          {...register("name")}
        />
        {errors.name ? (
          <p className="mt-2 text-sm text-red-500">{errors.name.message}</p>
        ) : null}
      </div>
      <div>
        <input
          className="field-input"
          placeholder="Email address"
          {...register("email")}
        />
        {errors.email ? (
          <p className="mt-2 text-sm text-red-500">{errors.email.message}</p>
        ) : null}
      </div>
      <div>
        <textarea
          className="field-input min-h-32"
          placeholder="Tell me about your idea"
          {...register("message")}
        />
        {errors.message ? (
          <p className="mt-2 text-sm text-red-500">{errors.message.message}</p>
        ) : null}
      </div>
      <Button type="submit" className="w-full" disabled={submitting}>
        {submitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
