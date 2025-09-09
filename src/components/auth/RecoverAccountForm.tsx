"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import Link from "next/link";
import { useTransition } from "react";
import { User, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { handleAccountRecovery } from "@/app/actions";

const formSchema = z.object({
  username: z.string().min(1, "Username is required"),
  question1: z.string().min(1, "Security question is required"),
  answer1: z.string().min(1, "Answer is required"),
  question2: z.string().min(1, "Security question is required"),
  answer2: z.string().min(1, "Answer is required"),
  question3: z.string().min(1, "Security question is required"),
  answer3: z.string().min(1, "Answer is required"),
});

export function RecoverAccountForm() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      question1: "What was your first pet's name?",
      answer1: "",
      question2: "What is your mother's maiden name?",
      answer2: "",
      question3: "What city were you born in?",
      answer3: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      const result = await handleAccountRecovery(values);
      if (result.recoverySuccessful) {
        toast({
          title: "Account Recovery Successful",
          description: result.reason || "You can now attempt to log in again.",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Account Recovery Failed",
          description: result.reason || "The provided answers could not be verified.",
        });
      }
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Recover Your Account</CardTitle>
        <CardDescription>
          Answer your security questions to regain access.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="your_username" {...field} className="pl-10" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-1 gap-x-4 gap-y-6 md:grid-cols-2">
                <FormField
                    control={form.control}
                    name="question1"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Question 1</FormLabel>
                            <FormControl>
                                <Input {...field} readOnly className="font-medium bg-muted/50" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="answer1"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Answer 1</FormLabel>
                            <FormControl>
                                <Input placeholder="Your answer" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="question2"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Question 2</FormLabel>
                            <FormControl>
                                <Input {...field} readOnly className="font-medium bg-muted/50" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="answer2"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Answer 2</FormLabel>
                            <FormControl>
                                <Input placeholder="Your answer" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="question3"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Question 3</FormLabel>
                            <FormControl>
                                <Input {...field} readOnly className="font-medium bg-muted/50"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="answer3"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Answer 3</FormLabel>
                            <FormControl>
                                <Input placeholder="Your answer" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 pt-6">
            <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={isPending}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Recover Account
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Remember your password?{" "}
              <Link href="/" className="font-medium text-primary hover:underline">
                Log in
              </Link>
            </p>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
