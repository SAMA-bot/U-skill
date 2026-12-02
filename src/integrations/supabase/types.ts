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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      achievement_badges: {
        Row: {
          badge_icon: string
          badge_name: string
          description: string | null
          earned_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          badge_icon?: string
          badge_name: string
          description?: string | null
          earned_at?: string
          id?: string
          user_id: string
        }
        Update: {
          badge_icon?: string
          badge_name?: string
          description?: string | null
          earned_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      activities: {
        Row: {
          activity_type: string | null
          completed_at: string | null
          created_at: string
          description: string | null
          id: string
          status: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_type?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          id?: string
          status?: string | null
          title: string
          user_id: string
        }
        Update: {
          activity_type?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          id?: string
          status?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action_type: string
          created_at: string
          entity_id: string | null
          entity_type: string
          id: string
          ip_address: string | null
          metadata: Json | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          action_type?: string
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      calendar_events: {
        Row: {
          color: string | null
          created_at: string
          description: string | null
          end_date: string | null
          event_date: string
          event_time: string | null
          event_type: string
          id: string
          is_important: boolean
          source: string | null
          source_id: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          event_date: string
          event_time?: string | null
          event_type?: string
          id?: string
          is_important?: boolean
          source?: string | null
          source_id?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          color?: string | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          event_date?: string
          event_time?: string | null
          event_type?: string
          id?: string
          is_important?: boolean
          source?: string | null
          source_id?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      capacity_skills: {
        Row: {
          created_at: string
          current_level: number | null
          id: string
          skill_name: string
          target_level: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_level?: number | null
          id?: string
          skill_name: string
          target_level?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_level?: number | null
          id?: string
          skill_name?: string
          target_level?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      course_enrollments: {
        Row: {
          completed_at: string | null
          course_id: string
          enrolled_at: string
          id: string
          progress_percentage: number | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          course_id: string
          enrolled_at?: string
          id?: string
          progress_percentage?: number | null
          status?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          course_id?: string
          enrolled_at?: string
          id?: string
          progress_percentage?: number | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses_public"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          category: string
          content_type: string
          course_type: string
          course_url: string | null
          created_at: string
          created_by: string
          department: string | null
          description: string | null
          document_url: string | null
          duration_hours: number | null
          id: string
          instructor_name: string | null
          is_mandatory: boolean
          is_published: boolean
          tags: string[] | null
          thumbnail_url: string | null
          title: string
          training_date: string | null
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          content_type?: string
          course_type?: string
          course_url?: string | null
          created_at?: string
          created_by: string
          department?: string | null
          description?: string | null
          document_url?: string | null
          duration_hours?: number | null
          id?: string
          instructor_name?: string | null
          is_mandatory?: boolean
          is_published?: boolean
          tags?: string[] | null
          thumbnail_url?: string | null
          title: string
          training_date?: string | null
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          category?: string
          content_type?: string
          course_type?: string
          course_url?: string | null
          created_at?: string
          created_by?: string
          department?: string | null
          description?: string | null
          document_url?: string | null
          duration_hours?: number | null
          id?: string
          instructor_name?: string | null
          is_mandatory?: boolean
          is_published?: boolean
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string
          training_date?: string | null
          updated_at?: string
          video_url?: string | null
        }
        Relationships: []
      }
      daily_checklist: {
        Row: {
          checklist_date: string
          completed: boolean
          created_at: string
          id: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checklist_date?: string
          completed?: boolean
          created_at?: string
          id?: string
          title: string
          user_id: string
        }
        Update: {
          checklist_date?: string
          completed?: boolean
          created_at?: string
          id?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      faculty_documents: {
        Row: {
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          document_type: string
          document_url: string
          file_name: string
          id: string
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          document_type?: string
          document_url: string
          file_name: string
          id?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          document_type?: string
          document_url?: string
          file_name?: string
          id?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      faculty_feedback: {
        Row: {
          category: string
          comment: string | null
          created_at: string
          faculty_id: string
          id: string
          rating: number
          reviewer_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          comment?: string | null
          created_at?: string
          faculty_id: string
          id?: string
          rating: number
          reviewer_id: string
        }
        Update: {
          category?: string
          comment?: string | null
          created_at?: string
          faculty_id?: string
          id?: string
          rating?: number
          reviewer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_faculty_feedback_faculty_id"
            columns: ["faculty_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      learning_modules: {
        Row: {
          created_at: string
          description: string | null
          id: string
          path_id: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          path_id: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          path_id?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_modules_path_id_fkey"
            columns: ["path_id"]
            isOneToOne: false
            referencedRelation: "learning_paths"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_path_progress: {
        Row: {
          completed_at: string | null
          created_at: string
          current_lesson_id: string | null
          id: string
          last_activity_at: string
          lessons_completed: number
          path_id: string
          started_at: string
          status: string
          total_lessons: number
          updated_at: string
          user_id: string
          xp_earned: number
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          current_lesson_id?: string | null
          id?: string
          last_activity_at?: string
          lessons_completed?: number
          path_id: string
          started_at?: string
          status?: string
          total_lessons?: number
          updated_at?: string
          user_id: string
          xp_earned?: number
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          current_lesson_id?: string | null
          id?: string
          last_activity_at?: string
          lessons_completed?: number
          path_id?: string
          started_at?: string
          status?: string
          total_lessons?: number
          updated_at?: string
          user_id?: string
          xp_earned?: number
        }
        Relationships: [
          {
            foreignKeyName: "learning_path_progress_current_lesson_id_fkey"
            columns: ["current_lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "learning_path_progress_path_id_fkey"
            columns: ["path_id"]
            isOneToOne: false
            referencedRelation: "learning_paths"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_paths: {
        Row: {
          color: string
          created_at: string
          created_by: string
          description: string | null
          difficulty: string
          estimated_hours: number
          icon: string
          id: string
          is_published: boolean
          sort_order: number
          target_audience: string | null
          thumbnail_url: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          created_by: string
          description?: string | null
          difficulty?: string
          estimated_hours?: number
          icon?: string
          id?: string
          is_published?: boolean
          sort_order?: number
          target_audience?: string | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          created_by?: string
          description?: string | null
          difficulty?: string
          estimated_hours?: number
          icon?: string
          id?: string
          is_published?: boolean
          sort_order?: number
          target_audience?: string | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      lesson_content: {
        Row: {
          content_type: string
          created_at: string
          document_url: string | null
          external_url: string | null
          id: string
          lesson_id: string
          sort_order: number
          text_content: string | null
          title: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          content_type?: string
          created_at?: string
          document_url?: string | null
          external_url?: string | null
          id?: string
          lesson_id: string
          sort_order?: number
          text_content?: string | null
          title: string
          video_url?: string | null
        }
        Update: {
          content_type?: string
          created_at?: string
          document_url?: string | null
          external_url?: string | null
          id?: string
          lesson_id?: string
          sort_order?: number
          text_content?: string | null
          title?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lesson_content_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_progress: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          lesson_id: string
          status: string
          updated_at: string
          user_id: string
          xp_earned: number
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id: string
          status?: string
          updated_at?: string
          user_id: string
          xp_earned?: number
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id?: string
          status?: string
          updated_at?: string
          user_id?: string
          xp_earned?: number
        }
        Relationships: [
          {
            foreignKeyName: "lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          created_at: string
          description: string | null
          duration_minutes: number
          id: string
          module_id: string
          sort_order: number
          title: string
          updated_at: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          duration_minutes?: number
          id?: string
          module_id: string
          sort_order?: number
          title: string
          updated_at?: string
          xp_reward?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          duration_minutes?: number
          id?: string
          module_id?: string
          sort_order?: number
          title?: string
          updated_at?: string
          xp_reward?: number
        }
        Relationships: [
          {
            foreignKeyName: "lessons_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "learning_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      motivation_scores: {
        Row: {
          created_at: string
          engagement_score: number | null
          id: string
          motivation_index: number | null
          user_id: string
          week_number: number
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          engagement_score?: number | null
          id?: string
          motivation_index?: number | null
          user_id: string
          week_number: number
          year: number
        }
        Update: {
          created_at?: string
          engagement_score?: number | null
          id?: string
          motivation_index?: number | null
          user_id?: string
          week_number?: number
          year?: number
        }
        Relationships: []
      }
      performance_goals: {
        Row: {
          academic_year: string
          created_at: string
          id: string
          target_score: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          academic_year: string
          created_at?: string
          id?: string
          target_score?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          academic_year?: string
          created_at?: string
          id?: string
          target_score?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      performance_metrics: {
        Row: {
          created_at: string
          id: string
          month: string
          research_score: number | null
          service_score: number | null
          teaching_score: number | null
          user_id: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          month: string
          research_score?: number | null
          service_score?: number | null
          teaching_score?: number | null
          user_id: string
          year: number
        }
        Update: {
          created_at?: string
          id?: string
          month?: string
          research_score?: number | null
          service_score?: number | null
          teaching_score?: number | null
          user_id?: string
          year?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          department: string | null
          designation: string | null
          email: string
          full_name: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          department?: string | null
          designation?: string | null
          email: string
          full_name: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          department?: string | null
          designation?: string | null
          email?: string
          full_name?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          action_type: string
          created_at: string
          id: string
          request_count: number | null
          user_id: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          created_at?: string
          id?: string
          request_count?: number | null
          user_id: string
          window_start?: string
        }
        Update: {
          action_type?: string
          created_at?: string
          id?: string
          request_count?: number | null
          user_id?: string
          window_start?: string
        }
        Relationships: []
      }
      reflection_journal: {
        Row: {
          content: string
          created_at: string
          id: string
          journal_date: string
          mood: string | null
          tags: string[] | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          journal_date?: string
          mood?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          journal_date?: string
          mood?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      self_assessments: {
        Row: {
          academic_year: string
          additional_comments: string | null
          created_at: string
          goals: string | null
          id: string
          research_rating: number
          service_rating: number
          strengths: string | null
          teaching_rating: number
          updated_at: string
          user_id: string
          weaknesses: string | null
        }
        ComputedFields: never
        Insert: {
          academic_year: string
          additional_comments?: string | null
          created_at?: string
          goals?: string | null
          id?: string
          research_rating: number
          service_rating: number
          strengths?: string | null
          teaching_rating: number
          updated_at?: string
          user_id: string
          weaknesses?: string | null
        }
        Update: {
          academic_year?: string
          additional_comments?: string | null
          created_at?: string
          goals?: string | null
          id?: string
          research_rating?: number
          service_rating?: number
          strengths?: string | null
          teaching_rating?: number
          updated_at?: string
          user_id?: string
          weaknesses?: string | null
        }
        Relationships: []
      }
      signup_telemetry: {
        Row: {
          created_at: string
          duration_ms: number | null
          email_domain: string | null
          error_code: string | null
          error_message: string | null
          http_status: number | null
          id: string
          metadata: NonNullable<Json>
          request_id: string
          stage: string
          status: string
          supabase_request_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_ms?: number | null
          email_domain?: string | null
          error_code?: string | null
          error_message?: string | null
          http_status?: number | null
          id?: string
          metadata?: NonNullable<Json>
          request_id: string
          stage: string
          status: string
          supabase_request_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          duration_ms?: number | null
          email_domain?: string | null
          error_code?: string | null
          error_message?: string | null
          http_status?: number | null
          id?: string
          metadata?: NonNullable<Json>
          request_id?: string
          stage?: string
          status?: string
          supabase_request_id?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_streaks: {
        Row: {
          current_streak: number
          id: string
          last_activity_date: string | null
          longest_streak: number
          streak_type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          current_streak?: number
          id?: string
          last_activity_date?: string | null
          longest_streak?: number
          streak_type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          current_streak?: number
          id?: string
          last_activity_date?: string | null
          longest_streak?: number
          streak_type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      xp_events: {
        Row: {
          created_at: string
          description: string | null
          id: string
          source_id: string
          source_type: string
          user_id: string
          xp_amount: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          source_id: string
          source_type: string
          user_id: string
          xp_amount?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          source_id?: string
          source_type?: string
          user_id?: string
          xp_amount?: number
        }
        Relationships: []
      }
    }
    Views: {
      courses_public: {
        Row: {
          category: string | null
          content_type: string | null
          course_type: string | null
          course_url: string | null
          created_at: string | null
          description: string | null
          document_url: string | null
          duration_hours: number | null
          id: string | null
          instructor_name: string | null
          is_published: boolean | null
          tags: string[] | null
          thumbnail_url: string | null
          title: string | null
          updated_at: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content_type?: string | null
          course_type?: string | null
          course_url?: string | null
          created_at?: string | null
          description?: string | null
          document_url?: string | null
          duration_hours?: number | null
          id?: string | null
          instructor_name?: string | null
          is_published?: boolean | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string | null
          video_url?: string | null
        }
        Update: {
          category?: string | null
          content_type?: string | null
          course_type?: string | null
          course_url?: string | null
          created_at?: string | null
          description?: string | null
          document_url?: string | null
          duration_hours?: number | null
          id?: string | null
          instructor_name?: string | null
          is_published?: boolean | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string | null
          video_url?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      auto_award_badges: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      check_rate_limit: {
        Args: {
          p_action_type: string
          p_max_requests?: number
          p_user_id: string
          p_window_minutes?: number
        }
        Returns: boolean
      }
      cleanup_old_rate_limits: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      complete_lesson: {
        Args: { p_lesson_id: string }
        Returns: {
          completed_at: string | null
          created_at: string
          id: string
          lesson_id: string
          status: string
          updated_at: string
          user_id: string
          xp_earned: number
        }
        SetofOptions: {
          from: "*"
          to: "lesson_progress"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_hod_of_user: { Args: { _target_user_id: string }; Returns: boolean }
      log_audit_event: {
        Args: {
          p_action_type: string
          p_entity_id?: string
          p_entity_type: string
          p_metadata?: Json
          p_user_id: string
        }
        Returns: string
      }
      start_lesson: {
        Args: { p_lesson_id: string }
        Returns: {
          completed_at: string | null
          created_at: string
          id: string
          lesson_id: string
          status: string
          updated_at: string
          user_id: string
          xp_earned: number
        }
        SetofOptions: {
          from: "*"
          to: "lesson_progress"
          isOneToOne: true
          isSetofReturn: false
        }
      }
    }
    Enums: {
      app_role: "admin" | "faculty" | "hod"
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
    Enums: {
      app_role: ["admin", "faculty", "hod"],
    },
  },
} as const
