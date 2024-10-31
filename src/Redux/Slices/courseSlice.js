import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const CourseApi = createApi({
  reducerPath: 'CourseApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://tep-back.onrender.com/api',
    debug: true,
    prepareHeaders: (headers,) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['courses'],
  endpoints: (builder) => ({
    getCourses: builder.query({
      query: () => ({
        url: '/courses',
        method: 'GET',
        providesTags: ['courses'],
        keepUnusedDataFor: 1,
      }),
      transformResponse: (response) => response.data, // Accede directamente a `data` en la respuesta
    }),
    postCourses: builder.mutation({
      query: (newBook) => ({
        url: '/courses',
        method: 'POST',
        body: newBook,
      }),
      invalidatesTags: ['course'],
      transformResponse: (response) => response.data,
    }),
    patchCourses: builder.mutation({
      query: (course) => {
        const _id = course._id
        const courseName = course.courseName
        const startDate = course.startDate
        const asignatureId = course.asignatureId
        const bookId = course.bookId
        const teacherId = course.teacherId 
        return {
          url: `/courses/${_id}`,
          method: 'PATCH',
          body: { courseName, startDate, asignatureId, bookId, teacherId },
          invalidatesTags: ['course'],
          
        keepUnusedDataFor: 1,
        }
      },
      invalidatesTags: ['Course'],
      transformResponse: (response) => {
        console.log(response)
        return response.data
      }},
    ),

    deleteCourses: builder.mutation({
      query: (id) => ({
        url: `/courses/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['course'],
      transformResponse: (response) => response.data,
    }),
    getById: builder.query({
      query: (_id) => ({
        url: `/courses/${_id}`,
        method: 'GET',
      }),
      transformResponse: (response) => response.data,
    }),
  }),
  async onQueryStarted(course, { dispatch, queryFulfilled }) {
    const patchResult = dispatch(
      CourseApi.util.updateQueryData('getCourses', undefined, (draft) => {
        const  courseIndex = draft.findIndex(c => c._id === course._id)
        if (courseIndex !== -1) {
            draft[courseIndex] = {...draft[courseIndex], ...course};
        }
      })
    )

    try { 
        await queryFulfilled;
    } catch (error) {
        patchResult.undo();
    }
  },
});

export const { useGetCoursesQuery, usePostCoursesMutation, usePatchCoursesMutation, useDeleteCoursesMutation, useGetByIdQuery } = CourseApi;
