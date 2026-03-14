import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle, Droplets, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Page } from "../App";
import {
  ALL_BLOOD_TYPES,
  BLOOD_TYPE_LABELS,
  type BloodType,
  useRegisterDonor,
} from "../hooks/useQueries";

interface Props {
  onNavigate: (page: Page) => void;
}

interface FormState {
  name: string;
  bloodType: BloodType | "";
  phoneNumber: string;
  city: string;
}

interface FormErrors {
  name?: string;
  bloodType?: string;
  phoneNumber?: string;
  city?: string;
}

export default function RegisterPage({ onNavigate }: Props) {
  const [form, setForm] = useState<FormState>({
    name: "",
    bloodType: "",
    phoneNumber: "",
    city: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const { mutate: registerDonor, isPending, isSuccess } = useRegisterDonor();

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.bloodType) newErrors.bloodType = "Blood type is required";
    if (!form.phoneNumber.trim())
      newErrors.phoneNumber = "Phone number is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (!form.bloodType) return;
    registerDonor(
      {
        name: form.name.trim(),
        bloodType: form.bloodType as BloodType,
        phoneNumber: form.phoneNumber.trim(),
        city: form.city.trim(),
      },
      {
        onSuccess: () => {
          toast.success("You have been registered as a blood donor!");
          setTimeout(() => onNavigate("donors"), 1500);
        },
        onError: () => {
          toast.error("Failed to register. Please try again.");
        },
      },
    );
  };

  return (
    <div className="container max-w-2xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-10"
      >
        <div className="flex items-center gap-3 mb-2">
          <Droplets className="w-6 h-6 text-primary" />
          <span className="text-sm font-medium text-primary font-body uppercase tracking-widest">
            Join the Registry
          </span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
          Register as Donor
        </h1>
        <p className="mt-3 text-muted-foreground font-body text-lg">
          Your blood type could save someone&apos;s life. Fill in your details
          below.
        </p>
      </motion.div>

      {isSuccess ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card border border-border rounded-xl p-12 text-center"
        >
          <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
          <h2 className="font-display text-2xl font-bold text-foreground mb-2">
            Registration Successful!
          </h2>
          <p className="text-muted-foreground font-body mb-6">
            Thank you for registering. Redirecting to donor list...
          </p>
        </motion.div>
      ) : (
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-6"
          noValidate
        >
          {/* Name */}
          <div className="space-y-2">
            <Label
              htmlFor="name"
              className="font-body text-foreground font-medium"
            >
              Full Name
            </Label>
            <Input
              id="name"
              data-ocid="register.name_input"
              type="text"
              placeholder="e.g. Maria Santos"
              value={form.name}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, name: e.target.value }));
                if (errors.name)
                  setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              className={`bg-secondary border-border text-foreground placeholder:text-muted-foreground font-body focus:border-primary focus:ring-primary/30 ${
                errors.name ? "border-destructive" : ""
              }`}
              autoComplete="name"
            />
            {errors.name && (
              <p className="text-xs text-destructive font-body">
                {errors.name}
              </p>
            )}
          </div>

          {/* Blood Type */}
          <div className="space-y-2">
            <Label
              htmlFor="blood-type"
              className="font-body text-foreground font-medium"
            >
              Blood Type
            </Label>
            <Select
              value={form.bloodType}
              onValueChange={(val) => {
                setForm((prev) => ({ ...prev, bloodType: val as BloodType }));
                if (errors.bloodType)
                  setErrors((prev) => ({ ...prev, bloodType: undefined }));
              }}
            >
              <SelectTrigger
                id="blood-type"
                data-ocid="register.blood_type_select"
                className={`bg-secondary border-border text-foreground font-body ${
                  errors.bloodType ? "border-destructive" : ""
                }`}
              >
                <SelectValue placeholder="Select your blood type" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {ALL_BLOOD_TYPES.map((bt) => (
                  <SelectItem key={bt} value={bt} className="font-body">
                    {BLOOD_TYPE_LABELS[bt]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.bloodType && (
              <p className="text-xs text-destructive font-body">
                {errors.bloodType}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div className="space-y-2">
            <Label
              htmlFor="phone"
              className="font-body text-foreground font-medium"
            >
              Phone Number
            </Label>
            <Input
              id="phone"
              data-ocid="register.phone_input"
              type="tel"
              placeholder="e.g. +1 555 123 4567"
              value={form.phoneNumber}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, phoneNumber: e.target.value }));
                if (errors.phoneNumber)
                  setErrors((prev) => ({ ...prev, phoneNumber: undefined }));
              }}
              className={`bg-secondary border-border text-foreground placeholder:text-muted-foreground font-body focus:border-primary focus:ring-primary/30 ${
                errors.phoneNumber ? "border-destructive" : ""
              }`}
              autoComplete="tel"
            />
            {errors.phoneNumber && (
              <p className="text-xs text-destructive font-body">
                {errors.phoneNumber}
              </p>
            )}
          </div>

          {/* City */}
          <div className="space-y-2">
            <Label
              htmlFor="city"
              className="font-body text-foreground font-medium"
            >
              City
            </Label>
            <Input
              id="city"
              data-ocid="register.city_input"
              type="text"
              placeholder="e.g. New York"
              value={form.city}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, city: e.target.value }));
                if (errors.city)
                  setErrors((prev) => ({ ...prev, city: undefined }));
              }}
              className={`bg-secondary border-border text-foreground placeholder:text-muted-foreground font-body focus:border-primary focus:ring-primary/30 ${
                errors.city ? "border-destructive" : ""
              }`}
              autoComplete="address-level2"
            />
            {errors.city && (
              <p className="text-xs text-destructive font-body">
                {errors.city}
              </p>
            )}
          </div>

          {/* Submit */}
          <div className="pt-2">
            <Button
              type="submit"
              data-ocid="register.submit_button"
              disabled={isPending}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold h-12 text-base"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Registering...
                </>
              ) : (
                "Register as Donor"
              )}
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground font-body">
            Already a donor?{" "}
            <button
              type="button"
              onClick={() => onNavigate("donors")}
              className="text-primary hover:underline"
            >
              View the donors list
            </button>
          </p>
        </motion.form>
      )}
    </div>
  );
}
