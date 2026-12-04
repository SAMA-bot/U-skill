DROP POLICY IF EXISTS "Published learning paths can access course videos" ON storage.objects;
CREATE POLICY "Published learning paths can access course videos"
ON storage.objects FOR SELECT TO authenticated
USING (
  bucket_id = 'course-videos'
  AND EXISTS (
    SELECT 1
    FROM public.lesson_content lc
    JOIN public.lessons l ON l.id = lc.lesson_id
    JOIN public.learning_modules lm ON lm.id = l.module_id
    JOIN public.learning_paths lp ON lp.id = lm.path_id
    WHERE lp.is_published IS TRUE
      AND lc.content_type = 'platform_video'
      AND (
        lc.video_url = storage.objects.name
        OR lc.video_url LIKE ('%/course-videos/' || storage.objects.name || '%')
      )
  )
);

DROP POLICY IF EXISTS "Published learning paths can access course documents" ON storage.objects;
CREATE POLICY "Published learning paths can access course documents"
ON storage.objects FOR SELECT TO authenticated
USING (
  bucket_id = 'course-documents'
  AND EXISTS (
    SELECT 1
    FROM public.lesson_content lc
    JOIN public.lessons l ON l.id = lc.lesson_id
    JOIN public.learning_modules lm ON lm.id = l.module_id
    JOIN public.learning_paths lp ON lp.id = lm.path_id
    WHERE lp.is_published IS TRUE
      AND lc.content_type = 'pdf'
      AND (
        lc.document_url = storage.objects.name
        OR lc.document_url LIKE ('%/course-documents/' || storage.objects.name || '%')
      )
  )
);

DROP POLICY IF EXISTS "HODs can access department faculty documents" ON storage.objects;
CREATE POLICY "HODs can access department faculty documents"
ON storage.objects FOR SELECT TO authenticated
USING (
  bucket_id = 'faculty-documents'
  AND EXISTS (
    SELECT 1
    FROM public.faculty_documents fd
    WHERE fd.document_url = storage.objects.name
      AND fd.deleted_at IS NULL
      AND public.is_hod_of_user(fd.user_id)
  )
);