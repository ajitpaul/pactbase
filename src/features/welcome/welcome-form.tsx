import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "../../components/ui/button";
import { Field } from "../../components/ui/field";
import { Input } from "../../components/ui/input";
import { welcomeSchema } from "./model";

export function WelcomeForm() {
  const [name, setName] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.input<typeof welcomeSchema>>({
    resolver: zodResolver(welcomeSchema),
    defaultValues: { name: "" },
  });
  const error = errors.name?.message;
  return (
    <form
      className="mt-6 grid gap-4"
      noValidate
      onSubmit={handleSubmit((values) => setName(values.name))}
    >
      <Field error={error} id="welcome-name" label="Name">
        <Input
          {...register("name")}
          aria-describedby={error ? "welcome-name-error" : undefined}
          aria-invalid={Boolean(error)}
          id="welcome-name"
        />
      </Field>
      <Button type="submit">Say hello</Button>
      <output>{name ? `Hello, ${name}!` : ""}</output>
    </form>
  );
}
