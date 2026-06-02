-- Study with Devanshu Sir - Sample Data Seed Script
-- Location: platform/supabase/seed_phase3_sample_data.sql

-- 1. Insert courses if they do not exist
INSERT INTO public.courses (id, title, slug, class_level, subject, description, is_premium)
VALUES 
  ('a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d', 'Class 9 IT — Strong Foundation', 'class-9-it', 'class-9', 'IT 402', 'Computer foundations, data entry skills, spreadsheets, and employability basics.', false),
  ('b2c3d4e5-f67a-8b9c-0d1e-2f3a4b5c6d7e', 'Class 10 IT 402 — Board Exam Ready', 'class-10-it', 'class-10', 'IT 402', 'Master advanced document styles, mail merge, macros, relational database structures, web security and board strategies.', false),
  ('c3d4e5f6-7a8b-9c0d-1e2f-3a4b5c6d7e8f', 'Class 11 CS — Python Logic Building', 'class-11-cs', 'class-11', 'CS 083', 'Computational thinking, problem solving, flow control, lists, tuples, and dictionaries.', false),
  ('d4e5f67a-8b9c-0d1e-2f3a-4b5c6d7e8f9a', 'Class 12 CS 083 — Score-Focused Revision', 'class-12-cs', 'class-12', 'CS 083', 'Python functions, scope, file handling, stack algorithms, SQL, database connectivity, and networking.', false)
ON CONFLICT (slug) DO UPDATE 
SET 
  title = EXCLUDED.title,
  class_level = EXCLUDED.class_level,
  subject = EXCLUDED.subject,
  description = EXCLUDED.description;

-- 2. Insert sample lessons
INSERT INTO public.lessons (id, course_id, title, slug, description, content, unit, class_level, subject, order_index, is_published, is_premium)
VALUES
  (
    'e5f67a8b-9c0d-1e2f-3a4b-5c6d7e8f9a0b',
    'b2c3d4e5-f67a-8b9c-0d1e-2f3a4b5c6d7e', -- Class 10 IT
    'Advanced Styles in Writer',
    'advanced-styles-writer',
    'Learn how to create and apply paragraph, page, and character styles in LibreOffice Writer.',
    'Syllabus Topic Content for Styles & Templates. Step 1: Open LibreOffice Writer. Step 2: Open Styles deck (F11)...',
    'Unit 1: Digital Documentation (Advanced)',
    'class-10-it',
    'IT 402',
    1,
    true,
    false
  ),
  (
    'f67a8b9c-0d1e-2f3a-4b5c-6d7e8f9a0b1c',
    'd4e5f67a-8b9c-0d1e-2f3a-4b5c6d7e8f9a', -- Class 12 CS
    'Python File Handling',
    'python-file-handling',
    'Understand file read, write, append operations for Text and Binary files.',
    'Text files: open(), read(), write(), close(). Binary files: pickle module, dump(), load().',
    'Unit 1: Computational Thinking and Programming - 2',
    'class-12-cs',
    'CS 083',
    1,
    true,
    true
  )
ON CONFLICT (id) DO NOTHING;

-- 3. Insert sample quizzes
-- Ensure correct answers are stored in quizzes.questions JSONB. Options do not contain isCorrect flags.
INSERT INTO public.quizzes (id, course_id, lesson_id, title, description, class_level, subject, topic, difficulty, estimated_minutes, questions, is_published, is_premium)
VALUES
  (
    '11111111-2222-3333-4444-555555555555',
    'b2c3d4e5-f67a-8b9c-0d1e-2f3a4b5c6d7e', -- Class 10 IT
    'e5f67a8b-9c0d-1e2f-3a4b-5c6d7e8f9a0b', -- Advanced Styles
    'Styles & Templates Practice Test',
    'Quick test to check your understanding of paragraph styles, template creations, and shortcuts.',
    'class-10-it',
    'IT 402',
    'Styles and Templates',
    'Beginner',
    10,
    '[
      {
        "id": "q1",
        "prompt": "Which shortcut key is used to open the Styles and Formatting window in LibreOffice Writer?",
        "options": ["F11", "F12", "F5", "Ctrl + F11"],
        "correct": "F11"
      },
      {
        "id": "q2",
        "prompt": "Which style affects selected text within a paragraph, such as font size or bold properties?",
        "options": ["Paragraph style", "Character style", "Page style", "Frame style"],
        "correct": "Character style"
      }
    ]'::jsonb,
    true,
    false
  ),
  (
    '22222222-3333-4444-5555-666666666666',
    'd4e5f67a-8b9c-0d1e-2f3a-4b5c6d7e8f9a', -- Class 12 CS
    'f67a8b9c-0d1e-2f3a-4b5c-6d7e8f9a0b1c', -- File Handling
    'Python Binary Files & Stacks',
    'Advanced quiz on binary file reads, EOFError checks, and Stack push/pop algorithms.',
    'class-12-cs',
    'CS 083',
    'File Handling and Stacks',
    'Advanced',
    15,
    '[
      {
        "id": "q1",
        "prompt": "Which module in Python is used for serialization and deserialization of binary files?",
        "options": ["csv", "json", "pickle", "os"],
        "correct": "pickle"
      },
      {
        "id": "q2",
        "prompt": "What exception is raised when reading past the end of a binary file in Python?",
        "options": ["FileNotFoundError", "EOFError", "IndexError", "ValueError"],
        "correct": "EOFError"
      }
    ]'::jsonb,
    true,
    true
  )
ON CONFLICT (id) DO NOTHING;

-- 4. Insert one sample contact message
INSERT INTO public.contact_messages (id, name, email, phone, reason, message, status, created_at)
VALUES
  (
    '33333333-4444-5555-6666-777777777777',
    'Rahul Kumar',
    'rahul.kumar@gmail.com',
    '+91 98765 01234',
    'Premium access',
    'Dear Devanshu Sir, I would like to get access keys to the premium worksheets. My parents talked to you on WhatsApp.',
    'new',
    now()
  )
ON CONFLICT (id) DO NOTHING;
