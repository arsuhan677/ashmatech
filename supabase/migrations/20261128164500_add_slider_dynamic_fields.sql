-- Add dynamic content fields to slider_slides for full dashboard control
ALTER TABLE public.slider_slides
  ADD COLUMN IF NOT EXISTS eyebrow_text TEXT,
  ADD COLUMN IF NOT EXISTS highlight_text TEXT,
  ADD COLUMN IF NOT EXISTS secondary_button_text TEXT,
  ADD COLUMN IF NOT EXISTS secondary_button_link TEXT,
  ADD COLUMN IF NOT EXISTS feature_1 TEXT,
  ADD COLUMN IF NOT EXISTS feature_2 TEXT,
  ADD COLUMN IF NOT EXISTS feature_3 TEXT;

-- Update existing slider slides with sensible defaults
UPDATE public.slider_slides
SET eyebrow_text = COALESCE(eyebrow_text, 'SMARTER EVERYDAY ACCESSORIES'),
    highlight_text = COALESCE(highlight_text, 'Better View.'),
    secondary_button_text = COALESCE(secondary_button_text, 'EXPLORE FEATURES'),
    secondary_button_link = COALESCE(secondary_button_link, ''),
    feature_1 = COALESCE(feature_1, 'Adjustable Viewing Angle'),
    feature_2 = COALESCE(feature_2, 'Stable Phone Support'),
    feature_3 = COALESCE(feature_3, 'Compact & Stylish Design');
