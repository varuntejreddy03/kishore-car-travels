import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarDays } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { site } from "../../data/site";
import { buildWhatsAppLink, callLink } from "../../lib/whatsapp";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";

const TRIP_TYPES = ["Local", "Outstation", "Airport", "Temple Trip"] as const;
type TripType = (typeof TRIP_TYPES)[number];

const TIME_SLOTS = [
  "6:00 AM",
  "7:00 AM",
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "2:00 PM",
  "4:00 PM",
  "6:00 PM",
  "8:00 PM",
  "10:00 PM",
  "Any time",
];

const VEHICLE_OPTIONS = ["Sedan", "SUV", "Innova", "Tempo Traveller", "Any"];

const DROP_PLACEHOLDERS: Record<TripType, string> = {
  Local: "e.g. Khammam town, a local area",
  Outstation: "e.g. Hyderabad, Vijayawada",
  Airport: "e.g. Hyderabad RGIA, Vijayawada airport",
  "Temple Trip": "e.g. Bhadrachalam, Srisailam",
};

const enquirySchema = z.object({
  pickup: z.string().trim().min(1, "Please enter your pickup location."),
  drop: z.string().trim().optional(),
  date: z.date({ error: "Please pick a travel date." }),
  time: z.string().min(1, "Please pick a time."),
  vehicle: z.string().min(1, "Please pick a vehicle."),
  name: z.string().trim().optional(),
  phone: z
    .string()
    .trim()
    .regex(/^\d{10}$/, "Enter a valid 10-digit mobile number."),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

/**
 * Quick enquiry card shown in the hero. On submit it builds a pre-filled
 * WhatsApp message and opens wa.me — there is no backend.
 */
export function QuickEnquiry() {
  const [tripType, setTripType] = useState<TripType>("Outstation");

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      pickup: "",
      drop: "",
      // No date picked yet; the cast keeps the required-date schema happy
      // until the user chooses one in the calendar.
      date: undefined as unknown as Date,
      time: "9:00 AM",
      vehicle: "Any",
      name: "",
      phone: "",
    },
  });

  const onSubmit = (values: EnquiryValues) => {
    const message = `Hello Kishore Car Travels! I need a ${tripType} trip. Pickup: ${values.pickup}, Drop: ${values.drop || "—"}, Date: ${format(values.date, "EEE, d MMM yyyy")}, Time: ${values.time}, Vehicle: ${values.vehicle}, Name: ${values.name || "—"}, Phone: ${values.phone}.`;
    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp…", {
      description: "Your trip details are filled in — just press send.",
    });
  };

  return (
    <Card className="rounded-2xl shadow-xl">
      <CardHeader className="pb-3">
        <CardTitle className="font-display text-xl text-brand">
          Get your fare on WhatsApp
        </CardTitle>
        <p className="text-sm text-muted">
          Fill in your trip — no account, no waiting.
        </p>
      </CardHeader>
      <CardContent>
        <Tabs
          value={tripType}
          onValueChange={(value) => setTripType(value as TripType)}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-4">
            {TRIP_TYPES.map((type) => (
              <TabsTrigger
                key={type}
                value={type}
                className="px-1 text-xs sm:text-sm"
              >
                {type}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          <div className="sm:col-span-1">
            <label
              htmlFor="enquiry-pickup"
              className="mb-1 block text-xs font-semibold text-ink"
            >
              Pickup location
            </label>
            <Input
              id="enquiry-pickup"
              placeholder="e.g. Mamillagudem, Khammam"
              autoComplete="address-line1"
              {...register("pickup")}
              aria-invalid={Boolean(errors.pickup)}
            />
            {errors.pickup ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.pickup.message}
              </p>
            ) : null}
          </div>

          <div className="sm:col-span-1">
            <label
              htmlFor="enquiry-drop"
              className="mb-1 block text-xs font-semibold text-ink"
            >
              Drop location
            </label>
            <Input
              id="enquiry-drop"
              placeholder={DROP_PLACEHOLDERS[tripType]}
              autoComplete="address-line1"
              {...register("drop")}
            />
          </div>

          <div className="sm:col-span-1">
            <span className="mb-1 block text-xs font-semibold text-ink">
              Travel date
            </span>
            <Controller
              name="date"
              control={control}
              render={({ field }) => (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !field.value && "text-muted-foreground",
                      )}
                      aria-invalid={Boolean(errors.date)}
                    >
                      <CalendarDays
                        className="mr-2 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      {field.value
                        ? format(field.value, "EEE, d MMM yyyy")
                        : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) =>
                        date < new Date(new Date().toDateString())
                      }
                    />
                  </PopoverContent>
                </Popover>
              )}
            />
            {errors.date ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.date.message}
              </p>
            ) : null}
          </div>

          <div className="sm:col-span-1">
            <span className="mb-1 block text-xs font-semibold text-ink">
              Time
            </span>
            <Controller
              name="time"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    id="enquiry-time"
                    className="w-full"
                    aria-invalid={Boolean(errors.time)}
                  >
                    <SelectValue placeholder="Pick a time" />
                  </SelectTrigger>
                  <SelectContent>
                    {TIME_SLOTS.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.time ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.time.message}
              </p>
            ) : null}
          </div>

          <div className="sm:col-span-2">
            <span className="mb-1 block text-xs font-semibold text-ink">
              Vehicle
            </span>
            <Controller
              name="vehicle"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    id="enquiry-vehicle"
                    className="w-full"
                    aria-invalid={Boolean(errors.vehicle)}
                  >
                    <SelectValue placeholder="Pick a vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    {VEHICLE_OPTIONS.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.vehicle ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.vehicle.message}
              </p>
            ) : null}
          </div>

          <div className="sm:col-span-1">
            <label
              htmlFor="enquiry-name"
              className="mb-1 block text-xs font-semibold text-ink"
            >
              Your name
            </label>
            <Input
              id="enquiry-name"
              placeholder="Your name"
              autoComplete="name"
              {...register("name")}
            />
          </div>

          <div className="sm:col-span-1">
            <label
              htmlFor="enquiry-phone"
              className="mb-1 block text-xs font-semibold text-ink"
            >
              Phone number
            </label>
            <Input
              id="enquiry-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="10-digit mobile number"
              maxLength={10}
              {...register("phone")}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.phone.message}
              </p>
            ) : null}
          </div>

          <div className="sm:col-span-2">
            <Button
              type="submit"
              variant="orange"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
            >
              Get Fare on WhatsApp
            </Button>
            <p className="mt-3 text-center text-sm text-muted">
              or call{" "}
              <a
                href={callLink(site.primaryPhone)}
                className="font-semibold text-brand underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {site.primaryPhone}
              </a>
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
