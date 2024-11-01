import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const booksApi = createApi({
  reducerPath: 'booksApi',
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
    getBooks: builder.query({
      query: () => ({
        url: '/books',
        method: 'GET',
      }),
      transformResponse: (response) => response.data, // Accede directamente a `data` en la respuesta
    }),
    postBooks: builder.mutation({
      query: (newBook) => ({
        url: '/books',
        method: 'POST',
        body: newBook,
      }),
      transformResponse: (response) => response.data,
    }),
    // patchBooks: builder.mutation({
    //   query: (Book) => {
    //     const _id = Book._id
    //     const title = Book.title
    //     const description = Book.description
    //     console.log(_id)
    //     return{
    //     url: `/books/${_id}`,
    //     method: 'PATCH',
    //     body: {title, description},
    //   }},
    //   transformResponse: (response) => response.data,
    // }),
    patchBooks: builder.mutation({
      query: (book) => {
        const _id = book._id
        const title = book.title
        const description = book.description
        // console.log(_id, title, description)
        return {
          url: `/books/${_id}`,
          method: 'PATCH',
          body: { title, description },
        }
      },
      transformResponse: (response) => {
        // console.log(response)
        return response.data
      }
    }),
deleteBooks: builder.mutation({
  query: (id) => {

    console.log(id)
    return {
      url: `/books/${id}`,
      method: 'DELETE',
    }
  },
  transformResponse: (response) => response.data,
}),
  getById: builder.query({
    query: (_id) => ({
      url: `/books/${_id}`,
      method: 'GET',
    }),
    transformResponse: (response) => response.data,
  }),
  }),

});

export const { useGetBooksQuery, usePostBooksMutation, usePatchBooksMutation, useDeleteBooksMutation, useGetByIdQuery } = booksApi;
