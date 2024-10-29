import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const CourseApi = createApi({
  reducerPath: 'CourseApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://tep-back.onrender.com/api',
    prepareHeaders: (headers,) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getCourses: builder.query({
      query: () => ({
        url: '/courses',
        method: 'GET',
      }),
      transformResponse: (response) => response.data, // Accede directamente a `data` en la respuesta
    }),
    postCourses: builder.mutation({
      query: (newBook) => ({
        url: '/courses',
        method: 'POST',
        body: newBook,
      }),
      transformResponse: (response) => response.data,
    }),
    patchCourses: builder.mutation({
      query: (course) => ({
        url: `/courses/${course._id}`,
        method: 'PATCH',
        body: course,
      }),
      transformResponse: (response) => response.data,
    }),
    deleteCourses: builder.mutation({
      query: (id) => ({
        url: `/courses/${id}`,
        method: 'DELETE',
      }),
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

});

export const { useGetCoursesQuery, usePostCoursesMutation, usePatchCoursesMutation, useDeleteCoursesMutation, useGetByIdQuery } = CourseApi;
