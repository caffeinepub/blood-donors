import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Droplets, MapPin, Phone, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Page } from "../App";
import {
  ALL_BLOOD_TYPES,
  BLOOD_TYPE_LABELS,
  BloodType,
  type Donor,
  useGetDonorsByBloodType,
} from "../hooks/useQueries";

interface Props {
  onNavigate: (page: Page) => void;
}

const BLOOD_TYPE_COLORS: Record<BloodType, string> = {
  [BloodType.aPositive]: "bg-red-900/40 text-red-300 border-red-700/50",
  [BloodType.aNegative]:
    "bg-orange-900/40 text-orange-300 border-orange-700/50",
  [BloodType.bPositive]: "bg-rose-900/40 text-rose-300 border-rose-700/50",
  [BloodType.bNegative]: "bg-pink-900/40 text-pink-300 border-pink-700/50",
  [BloodType.abPositive]: "bg-primary/10 text-primary border-primary/40",
  [BloodType.abNegative]: "bg-red-950/60 text-red-200 border-red-600/50",
  [BloodType.oPositive]: "bg-amber-900/40 text-amber-300 border-amber-700/50",
  [BloodType.oNegative]:
    "bg-yellow-900/40 text-yellow-300 border-yellow-700/50",
};

const SKELETON_KEYS = ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6"];

function BloodTypeBadge({ bloodType }: { bloodType: BloodType }) {
  const label = BLOOD_TYPE_LABELS[bloodType];
  return (
    <div className="w-14 h-14 rounded-full flex items-center justify-center border-2 border-primary/50 bg-primary/10 crimson-glow flex-shrink-0">
      <span className="font-display font-bold text-sm text-primary leading-tight text-center">
        {label}
      </span>
    </div>
  );
}

function DonorCard({ donor, index }: { donor: Donor; index: number }) {
  const ocid = `donors.item.${index + 1}`;
  return (
    <motion.div
      data-ocid={ocid}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="card-hover"
    >
      <div className="bg-card border border-border rounded-lg p-5 flex gap-4 items-start">
        <BloodTypeBadge bloodType={donor.bloodType} />
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-lg text-foreground truncate">
            {donor.name}
          </h3>
          <div className="mt-2 flex flex-wrap gap-3">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="w-3.5 h-3.5 text-primary/70 flex-shrink-0" />
              <span className="text-sm font-body truncate">{donor.city}</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Phone className="w-3.5 h-3.5 text-primary/70 flex-shrink-0" />
              <span className="text-sm font-body">{donor.phoneNumber}</span>
            </div>
          </div>
          <div className="mt-3">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border font-body ${
                BLOOD_TYPE_COLORS[donor.bloodType] ||
                "bg-primary/10 text-primary border-primary/30"
              }`}
            >
              Blood Type {BLOOD_TYPE_LABELS[donor.bloodType]}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function DonorsPage({ onNavigate }: Props) {
  const [selectedBloodType, setSelectedBloodType] = useState<BloodType | null>(
    null,
  );
  const {
    data: donors,
    isLoading,
    isError,
  } = useGetDonorsByBloodType(selectedBloodType);

  return (
    <div className="container max-w-6xl mx-auto px-4 sm:px-6 py-10">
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
            Registry
          </span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
          Blood Donors
        </h1>
        <p className="mt-3 text-muted-foreground font-body text-lg">
          Browse registered donors by blood type. Every donation saves lives.
        </p>
      </motion.div>

      {/* Filter bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex flex-wrap items-center gap-3 mb-8"
      >
        <span className="text-sm text-muted-foreground font-body">
          Filter by blood type:
        </span>
        <Select
          value={selectedBloodType ?? "all"}
          onValueChange={(val) =>
            setSelectedBloodType(val === "all" ? null : (val as BloodType))
          }
        >
          <SelectTrigger
            data-ocid="donors.filter.select"
            className="w-44 bg-card border-border text-foreground font-body"
          >
            <SelectValue placeholder="All blood types" />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            <SelectItem value="all" className="font-body">
              All blood types
            </SelectItem>
            {ALL_BLOOD_TYPES.map((bt) => (
              <SelectItem key={bt} value={bt} className="font-body">
                {BLOOD_TYPE_LABELS[bt]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {selectedBloodType && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedBloodType(null)}
            className="text-muted-foreground hover:text-foreground font-body"
          >
            Clear
          </Button>
        )}
        {!isLoading && donors && (
          <span className="ml-auto flex items-center gap-1.5 text-sm text-muted-foreground font-body">
            <Users className="w-4 h-4" />
            {donors.length} donor{donors.length !== 1 ? "s" : ""}
          </span>
        )}
      </motion.div>

      {/* Loading state */}
      {isLoading && (
        <div
          data-ocid="donors.loading_state"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {SKELETON_KEYS.map((key) => (
            <div
              key={key}
              className="bg-card border border-border rounded-lg p-5 flex gap-4"
            >
              <Skeleton className="w-14 h-14 rounded-full bg-secondary" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-3/4 bg-secondary" />
                <Skeleton className="h-4 w-1/2 bg-secondary" />
                <Skeleton className="h-4 w-2/3 bg-secondary" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error state */}
      {isError && (
        <div
          data-ocid="donors.error_state"
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-destructive/10 border border-destructive/30 flex items-center justify-center mb-4">
            <span className="text-2xl">!</span>
          </div>
          <h3 className="font-display text-xl font-semibold text-foreground mb-2">
            Failed to load donors
          </h3>
          <p className="text-muted-foreground font-body">
            Please try refreshing the page.
          </p>
        </div>
      )}

      {/* Empty state */}
      {!isLoading && !isError && donors && donors.length === 0 && (
        <motion.div
          data-ocid="donors.empty_state"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-24 text-center"
        >
          <div className="relative mb-6">
            <div className="w-24 h-24 rounded-full bg-primary/5 border border-primary/20 flex items-center justify-center">
              <Droplets className="w-10 h-10 text-primary/40" />
            </div>
          </div>
          <h3 className="font-display text-2xl font-semibold text-foreground mb-2">
            {selectedBloodType
              ? `No ${BLOOD_TYPE_LABELS[selectedBloodType]} donors yet`
              : "No donors registered yet"}
          </h3>
          <p className="text-muted-foreground font-body mb-6 max-w-sm">
            Be the first to register as a blood donor and help save lives in
            your community.
          </p>
          <Button
            onClick={() => onNavigate("register")}
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-body"
          >
            Register as Donor
          </Button>
        </motion.div>
      )}

      {/* Donors grid */}
      {!isLoading && !isError && donors && donors.length > 0 && (
        <motion.div
          data-ocid="donors.list"
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {donors.map((donor, index) => (
              <DonorCard key={String(donor.id)} donor={donor} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
