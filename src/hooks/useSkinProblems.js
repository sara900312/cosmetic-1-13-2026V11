import { useQuery } from "@tanstack/react-query";
import { useSupabase } from "@/contexts/SupabaseContext";

export const useSkinProblems = () => {
  const { supabase } = useSupabase();

  return useQuery({
    queryKey: ["skin-problems"],
    queryFn: async () => {
      if (!supabase) {
        console.warn('Supabase client not initialized');
        return [];
      }

      const { data, error } = await supabase
        .from("skin_problems")
        .select(
          `id,
           name_ar,
           name_en,
           emoji,
           description,
           card_image_url,
           morning_image_url,
           evening_image_url,
           special_care_image_url`
        )
        .order("name_ar", { ascending: true });

      if (error) {
        console.error('Error fetching skin problems:', error);
        throw error;
      }
      return data || [];
    },
    enabled: !!supabase,
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });
};
