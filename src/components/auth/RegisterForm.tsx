"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, User } from "lucide-react";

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
import { Separator } from "@/components/ui/separator";

const formSchema = z
  .object({
    username: z.string().min(3, "Username must be at least 3 characters"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
    question1: z.string().min(1, "Security question is required"),
    answer1: z.string().min(1, "Answer is required"),
    question2: z.string().min(1, "Security question is required"),
    answer2: z.string().min(1, "Answer is required"),
    question3: z.string().min(1, "Security question is required"),
    answer3: z.string().min(1, "Answer is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export function RegisterForm() {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
      confirmPassword: "",
      question1: "What was your first pet's name?",
      answer1: "",
      question2: "What is your mother's maiden name?",
      answer2: "",
      question3: "What city were you born in?",
      answer3: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // NOTE: This is a mock registration.
    // In a real app, you'd call your backend API here to create the user.
    console.log(values);
    toast({
      title: "Registration Successful",
      description: "You can now log in with your new account.",
    });
    router.push("/");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Create an account</CardTitle>
        <CardDescription>
          Enter your details to create a new account.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input type="password" placeholder="••••••••" {...field} className="pl-10" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input type="password" placeholder="••••••••" {...field} className="pl-10" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Separator />
            
            <div className="space-y-2">
                <h3 className="font-medium">Security Questions</h3>
                <p className="text-sm text-muted-foreground">These will be used for account recovery.</p>
            </div>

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
            <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
              Create Account
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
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
