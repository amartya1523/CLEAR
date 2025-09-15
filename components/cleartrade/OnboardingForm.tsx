"use client"
import { useState } from "react"

import { useForm } from "react-hook-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

interface FormData {
  name: string
  age: string
  income: string
  experience: string
  panCard: string
  riskAppetite: string
}

interface OnboardingFormProps {
  onProfileSaved?: () => void // Changed from onProfileComplete to onProfileSaved
}

export function OnboardingForm({ onProfileSaved }: OnboardingFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const { register, handleSubmit, reset, setValue } = useForm<FormData>({
    defaultValues: {
      name: "",
      age: "",
      income: "",
      experience: "",
      panCard: "",
      riskAppetite: "moderate",
    },
  })

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log("[v0] Profile saved:", data)
    setIsSubmitted(true)

    onProfileSaved?.()

    // Clear form data after successful submission
    reset()

    setIsSubmitting(false)

    // Reset submitted state after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Investor Onboarding</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Enter your name" {...register("name")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input id="age" type="number" placeholder="e.g., 30" {...register("age")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="income">Income Range</Label>
              <Select onValueChange={(value) => setValue("income", value)} defaultValue="">
                <SelectTrigger>
                  <SelectValue placeholder="Select range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lt5">Below ₹5L</SelectItem>
                  <SelectItem value="5to10">₹5L–₹10L</SelectItem>
                  <SelectItem value="10to25">₹10L–₹25L</SelectItem>
                  <SelectItem value="gt25">Above ₹25L</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="experience">Investment Experience</Label>
              <Select onValueChange={(value) => setValue("experience", value)} defaultValue="">
                <SelectTrigger>
                  <SelectValue placeholder="Select experience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="basic">Basic</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="panCard">PAN Card Number</Label>
              <Input
                id="panCard"
                placeholder="e.g., ABCDE1234F"
                {...register("panCard")}
                className="uppercase"
                maxLength={10}
              />
            </div>

            <div className="space-y-2">
              <Label>Risk Appetite</Label>
              <RadioGroup
                onValueChange={(value) => setValue("riskAppetite", value)}
                defaultValue="moderate"
                className="flex items-center gap-6"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="low" id="risk-low" />
                  <Label htmlFor="risk-low">Low</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="moderate" id="risk-moderate" />
                  <Label htmlFor="risk-moderate">Moderate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="high" id="risk-high" />
                  <Label htmlFor="risk-high">High</Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          <div className="text-sm text-muted-foreground">Future: Integrate DigiLocker / Aadhaar eKYC.</div>

          <div className="flex justify-end">
            <Button
              type="submit"
              disabled={isSubmitting}
              className={isSubmitted ? "bg-green-600 hover:bg-green-700" : ""}
            >
              {isSubmitting ? "Saving..." : isSubmitted ? "Profile Saved!" : "Save Profile"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
