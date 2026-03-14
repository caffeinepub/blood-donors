import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BloodType, type Donor } from "../backend";
import { useActor } from "./useActor";

export { BloodType };
export type { Donor };

export const BLOOD_TYPE_LABELS: Record<BloodType, string> = {
  [BloodType.aPositive]: "A+",
  [BloodType.aNegative]: "A-",
  [BloodType.bPositive]: "B+",
  [BloodType.bNegative]: "B-",
  [BloodType.abPositive]: "AB+",
  [BloodType.abNegative]: "AB-",
  [BloodType.oPositive]: "O+",
  [BloodType.oNegative]: "O-",
};

export const ALL_BLOOD_TYPES = [
  BloodType.aPositive,
  BloodType.aNegative,
  BloodType.bPositive,
  BloodType.bNegative,
  BloodType.abPositive,
  BloodType.abNegative,
  BloodType.oPositive,
  BloodType.oNegative,
];

export function useGetAllDonors() {
  const { actor, isFetching } = useActor();
  return useQuery<Donor[]>({
    queryKey: ["donors"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllDonors();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetDonorsByBloodType(bloodType: BloodType | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Donor[]>({
    queryKey: ["donors", bloodType],
    queryFn: async () => {
      if (!actor) return [];
      if (!bloodType) return actor.getAllDonors();
      return actor.getDonorsByBloodType(bloodType);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRegisterDonor() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      bloodType,
      phoneNumber,
      city,
    }: {
      name: string;
      bloodType: BloodType;
      phoneNumber: string;
      city: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      await actor.registerDonor(name, bloodType, phoneNumber, city);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["donors"] });
    },
  });
}
