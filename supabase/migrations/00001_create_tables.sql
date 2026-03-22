-- Profiles table (extends auth.users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Children table
CREATE TABLE public.children (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  age INTEGER NOT NULL CHECK (age >= 1 AND age <= 12),
  avatar_key TEXT NOT NULL DEFAULT 'bear',
  favorite_themes TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE INDEX idx_children_parent ON public.children(parent_id);

-- Stories table
CREATE TABLE public.stories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  child_id UUID NOT NULL REFERENCES public.children(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  theme TEXT NOT NULL,
  genre TEXT NOT NULL DEFAULT 'heartwarming' CHECK (genre IN ('funny', 'mystery', 'rhyming', 'educational', 'heartwarming', 'musical', 'action', 'calming')),
  duration TEXT NOT NULL CHECK (duration IN ('short', 'medium', 'long')),
  target_age INTEGER NOT NULL,
  is_saved BOOLEAN DEFAULT false NOT NULL,
  audio_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE INDEX idx_stories_parent ON public.stories(parent_id);
CREATE INDEX idx_stories_child ON public.stories(child_id);

-- Story pages table
CREATE TABLE public.story_pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  story_id UUID NOT NULL REFERENCES public.stories(id) ON DELETE CASCADE,
  page_number INTEGER NOT NULL,
  text_content TEXT NOT NULL,
  illustration_key TEXT,
  illustration_mood TEXT,
  audio_start_ms INTEGER,
  audio_end_ms INTEGER,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  UNIQUE(story_id, page_number)
);

CREATE INDEX idx_story_pages_story ON public.story_pages(story_id);

-- Daily usage tracking
CREATE TABLE public.daily_usage (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  usage_date DATE NOT NULL DEFAULT CURRENT_DATE,
  stories_generated INTEGER DEFAULT 0 NOT NULL,
  UNIQUE(parent_id, usage_date)
);

CREATE INDEX idx_daily_usage_lookup ON public.daily_usage(parent_id, usage_date);

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.children ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.story_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_usage ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Children policies
CREATE POLICY "Parents can view own children" ON public.children FOR SELECT USING (auth.uid() = parent_id);
CREATE POLICY "Parents can insert own children" ON public.children FOR INSERT WITH CHECK (auth.uid() = parent_id);
CREATE POLICY "Parents can update own children" ON public.children FOR UPDATE USING (auth.uid() = parent_id);
CREATE POLICY "Parents can delete own children" ON public.children FOR DELETE USING (auth.uid() = parent_id);

-- Stories policies
CREATE POLICY "Parents can view own stories" ON public.stories FOR SELECT USING (auth.uid() = parent_id);
CREATE POLICY "Parents can insert own stories" ON public.stories FOR INSERT WITH CHECK (auth.uid() = parent_id);
CREATE POLICY "Parents can update own stories" ON public.stories FOR UPDATE USING (auth.uid() = parent_id);
CREATE POLICY "Parents can delete own stories" ON public.stories FOR DELETE USING (auth.uid() = parent_id);

-- Story pages policies
CREATE POLICY "Parents can view own story pages" ON public.story_pages FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.stories WHERE stories.id = story_pages.story_id AND stories.parent_id = auth.uid()));
CREATE POLICY "Parents can insert own story pages" ON public.story_pages FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM public.stories WHERE stories.id = story_pages.story_id AND stories.parent_id = auth.uid()));

-- Daily usage policies
CREATE POLICY "Users can view own usage" ON public.daily_usage FOR SELECT USING (auth.uid() = parent_id);
CREATE POLICY "Users can insert own usage" ON public.daily_usage FOR INSERT WITH CHECK (auth.uid() = parent_id);
CREATE POLICY "Users can update own usage" ON public.daily_usage FOR UPDATE USING (auth.uid() = parent_id);
