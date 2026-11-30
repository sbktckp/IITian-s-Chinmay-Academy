-- SAMPLE data for testing. Replace titles and prices before launch.
-- Generated from src/content/store-courses.ts

insert into public.courses (id, slug, title, subtitle, description, price_paise, thumbnail, category, highlights, is_sample, published, sort)
values ('11111111-1111-4111-8111-111111111111', 'jee-physics-friction-and-rolling', 'JEE Physics: Friction & Rolling Motion', 'Build intuition for the questions students most often get wrong.', 'A short problem-led module on friction and rolling motion. Each lesson starts from a physical situation, then builds the free-body diagram and the equations.', 99900, '/media/photos/classroom-board.webp', 'JEE', array['Concept-first explanations', 'Watch on any device', 'Preview lesson included'], true, true, 0)
on conflict (id) do nothing;
insert into public.lessons (id, course_id, slug, title, module, is_preview, position) values ('a1111111-0000-4000-8000-000000000001', '11111111-1111-4111-8111-111111111111', 'walking-friction', 'Walking Friction', 'Friction', true, 0) on conflict (id) do nothing;
insert into public.lesson_videos (lesson_id, provider, asset_id) values ('a1111111-0000-4000-8000-000000000001', 'youtube', 'W_fOjtPB_wg') on conflict (lesson_id) do nothing;
insert into public.lessons (id, course_id, slug, title, module, is_preview, position) values ('a1111111-0000-4000-8000-000000000002', '11111111-1111-4111-8111-111111111111', 'direction-of-rolling-friction', 'Direction of Rolling Friction', 'Rolling motion', false, 1) on conflict (id) do nothing;
insert into public.lesson_videos (lesson_id, provider, asset_id) values ('a1111111-0000-4000-8000-000000000002', 'youtube', 'hG8drFBh1fM') on conflict (lesson_id) do nothing;
insert into public.lessons (id, course_id, slug, title, module, is_preview, position) values ('a1111111-0000-4000-8000-000000000003', '11111111-1111-4111-8111-111111111111', 'cylinder-on-incline', 'Cylinder Rolling on an Inclined Plane', 'Rolling motion', false, 2) on conflict (id) do nothing;
insert into public.lesson_videos (lesson_id, provider, asset_id) values ('a1111111-0000-4000-8000-000000000003', 'youtube', 'EPhamLG6-pk') on conflict (lesson_id) do nothing;
insert into public.lessons (id, course_id, slug, title, module, is_preview, position) values ('a1111111-0000-4000-8000-000000000004', '11111111-1111-4111-8111-111111111111', 'double-bounce', 'Collision: Double Bounce', 'Collisions', false, 3) on conflict (id) do nothing;
insert into public.lesson_videos (lesson_id, provider, asset_id) values ('a1111111-0000-4000-8000-000000000004', 'youtube', '930CkmLY9KI') on conflict (lesson_id) do nothing;

insert into public.courses (id, slug, title, subtitle, description, price_paise, thumbnail, category, highlights, is_sample, published, sort)
values ('22222222-2222-4222-8222-222222222222', 'concept-clinic-chemistry-maths', 'Concept Clinic: Chemistry, Maths & Optics', 'Three ideas that unlock a lot of exam questions.', 'Focused lessons on simultaneous equilibrium, complex numbers and refraction, taught from first principles.', 79900, '/media/photos/personal-coaching.webp', 'Foundation', array['Bite-sized lessons', 'Revise at your own pace', 'Preview lesson included'], true, true, 1)
on conflict (id) do nothing;
insert into public.lessons (id, course_id, slug, title, module, is_preview, position) values ('a2222222-0000-4000-8000-000000000001', '22222222-2222-4222-8222-222222222222', 'simultaneous-equilibrium', 'Simultaneous Equilibrium', 'Chemistry', true, 0) on conflict (id) do nothing;
insert into public.lesson_videos (lesson_id, provider, asset_id) values ('a2222222-0000-4000-8000-000000000001', 'youtube', '7eKdVqztxk4') on conflict (lesson_id) do nothing;
insert into public.lessons (id, course_id, slug, title, module, is_preview, position) values ('a2222222-0000-4000-8000-000000000002', '22222222-2222-4222-8222-222222222222', 'i-to-the-power-i', 'i to the Power i', 'Mathematics', false, 1) on conflict (id) do nothing;
insert into public.lesson_videos (lesson_id, provider, asset_id) values ('a2222222-0000-4000-8000-000000000002', 'youtube', 'vcza8BV15Kk') on conflict (lesson_id) do nothing;
insert into public.lessons (id, course_id, slug, title, module, is_preview, position) values ('a2222222-0000-4000-8000-000000000003', '22222222-2222-4222-8222-222222222222', 'refraction-basics', 'Refraction Basics', 'Physics', false, 2) on conflict (id) do nothing;
insert into public.lesson_videos (lesson_id, provider, asset_id) values ('a2222222-0000-4000-8000-000000000003', 'youtube', '0oYhmbKka8c') on conflict (lesson_id) do nothing;

insert into public.courses (id, slug, title, subtitle, description, price_paise, thumbnail, category, highlights, is_sample, published, sort)
values ('33333333-3333-4333-8333-333333333333', 'exam-strategy-masterclass', 'Exam Strategy Masterclass', 'How to prepare, revise and perform on the day.', 'Guidance on exam strategy, balancing boards with JEE, and improving focus and study quality.', 49900, '/media/photos/foundation-student.webp', 'Strategy', array['For JEE, NEET and boards', 'Practical study habits', 'Preview lesson included'], true, true, 2)
on conflict (id) do nothing;
insert into public.lessons (id, course_id, slug, title, module, is_preview, position) values ('a3333333-0000-4000-8000-000000000001', '33333333-3333-4333-8333-333333333333', 'importance-of-exam-strategies', 'Importance of Exam Strategies', 'Strategy', true, 0) on conflict (id) do nothing;
insert into public.lesson_videos (lesson_id, provider, asset_id) values ('a3333333-0000-4000-8000-000000000001', 'youtube', 'kPt-9FJWmjw') on conflict (lesson_id) do nothing;
insert into public.lessons (id, course_id, slug, title, module, is_preview, position) values ('a3333333-0000-4000-8000-000000000002', '33333333-3333-4333-8333-333333333333', 'jee-results-and-boards', 'JEE Results and Boards', 'Strategy', false, 1) on conflict (id) do nothing;
insert into public.lesson_videos (lesson_id, provider, asset_id) values ('a3333333-0000-4000-8000-000000000002', 'youtube', 'kUBfJN7MHCU') on conflict (lesson_id) do nothing;
insert into public.lessons (id, course_id, slug, title, module, is_preview, position) values ('a3333333-0000-4000-8000-000000000003', '33333333-3333-4333-8333-333333333333', 'focus-and-productivity', '5 Ways to Improve Focus and Productivity', 'Habits', false, 2) on conflict (id) do nothing;
insert into public.lesson_videos (lesson_id, provider, asset_id) values ('a3333333-0000-4000-8000-000000000003', 'youtube', '2mNBvA3R1uI') on conflict (lesson_id) do nothing;
