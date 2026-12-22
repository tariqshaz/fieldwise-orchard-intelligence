export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      areas: {
        Row: {
          created_at: string
          created_by: string | null
          farm_id: string
          id: string
          kind: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          farm_id: string
          id?: string
          kind: string
          name: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          farm_id?: string
          id?: string
          kind?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "areas_farm_id_fkey"
            columns: ["farm_id"]
            isOneToOne: false
            referencedRelation: "farms"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_events: {
        Row: {
          action: string
          actor_user_id: string | null
          detail: NonNullable<Json>
          entity_id: string | null
          entity_type: string
          farm_id: string
          id: number
          occurred_at: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id?: string | null
          detail?: NonNullable<Json>
          entity_id?: string | null
          entity_type: string
          farm_id: string
          id?: never
          occurred_at?: string
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          detail?: NonNullable<Json>
          entity_id?: string | null
          entity_type?: string
          farm_id?: string
          id?: never
          occurred_at?: string
        }
        Relationships: []
      }
      evidence_observations: {
        Row: {
          acquired_at: string
          area_id: string
          attribution: string
          caveats: string[]
          created_at: string
          created_by: string | null
          evidence_type: string
          farm_id: string
          histogram: NonNullable<Json>
          histogram_overflow: number
          histogram_underflow: number
          id: string
          masking: NonNullable<Json>
          ndvi_max: number | null
          ndvi_mean: number | null
          ndvi_min: number | null
          ndvi_p10: number | null
          ndvi_p50: number | null
          ndvi_p90: number | null
          ndvi_stddev: number | null
          no_data_count: number
          platform: string | null
          quality_status: string
          retrieved_at: string
          sample_count: number
          source: string
          source_ref: string
          spatial_resolution_m: number
          supersedes_id: string | null
          temporal_resolution: string
          tile_cloud_cover_pct: number | null
          units: string
          valid_pixel_pct: number
        }
        ComputedFields: never
        Insert: {
          acquired_at: string
          area_id: string
          attribution: string
          caveats?: string[]
          created_at?: string
          created_by?: string | null
          evidence_type: string
          farm_id: string
          histogram?: NonNullable<Json>
          histogram_overflow?: number
          histogram_underflow?: number
          id?: string
          masking?: NonNullable<Json>
          ndvi_max?: number | null
          ndvi_mean?: number | null
          ndvi_min?: number | null
          ndvi_p10?: number | null
          ndvi_p50?: number | null
          ndvi_p90?: number | null
          ndvi_stddev?: number | null
          no_data_count: number
          platform?: string | null
          quality_status: string
          retrieved_at: string
          sample_count: number
          source: string
          source_ref: string
          spatial_resolution_m: number
          supersedes_id?: string | null
          temporal_resolution: string
          tile_cloud_cover_pct?: number | null
          units: string
          valid_pixel_pct: number
        }
        Update: {
          acquired_at?: string
          area_id?: string
          attribution?: string
          caveats?: string[]
          created_at?: string
          created_by?: string | null
          evidence_type?: string
          farm_id?: string
          histogram?: NonNullable<Json>
          histogram_overflow?: number
          histogram_underflow?: number
          id?: string
          masking?: NonNullable<Json>
          ndvi_max?: number | null
          ndvi_mean?: number | null
          ndvi_min?: number | null
          ndvi_p10?: number | null
          ndvi_p50?: number | null
          ndvi_p90?: number | null
          ndvi_stddev?: number | null
          no_data_count?: number
          platform?: string | null
          quality_status?: string
          retrieved_at?: string
          sample_count?: number
          source?: string
          source_ref?: string
          spatial_resolution_m?: number
          supersedes_id?: string | null
          temporal_resolution?: string
          tile_cloud_cover_pct?: number | null
          units?: string
          valid_pixel_pct?: number
        }
        Relationships: [
          {
            foreignKeyName: "evidence_observations_area_fk"
            columns: ["farm_id", "area_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["farm_id", "id"]
          },
          {
            foreignKeyName: "evidence_observations_farm_id_fkey"
            columns: ["farm_id"]
            isOneToOne: false
            referencedRelation: "farms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_observations_supersedes_fk"
            columns: ["farm_id", "supersedes_id"]
            isOneToOne: false
            referencedRelation: "evidence_observations"
            referencedColumns: ["farm_id", "id"]
          },
        ]
      }
      farm_members: {
        Row: {
          created_at: string
          farm_id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          farm_id: string
          role: string
          user_id: string
        }
        Update: {
          created_at?: string
          farm_id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "farm_members_farm_id_fkey"
            columns: ["farm_id"]
            isOneToOne: false
            referencedRelation: "farms"
            referencedColumns: ["id"]
          },
        ]
      }
      farms: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      farm_role: { Args: { p_farm_id: string }; Returns: string }
      is_audit_detail: { Args: { value: Json }; Returns: boolean }
      is_bounded_caveats: { Args: { value: string[] }; Returns: boolean }
      is_masking_disclosure: { Args: { value: Json }; Returns: boolean }
      is_ndvi_histogram: { Args: { value: Json }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
