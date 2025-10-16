import * as yup from 'yup';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '';

const documentSchema = yup.object({
  id: yup.number().required(),
  name: yup.string().required(),
  description: yup.string().required(),
  image: yup.string().nullable().defined(),
});

const documentsSchema = yup.array().of(documentSchema).required();

export async function fetchDocuments(search: string){
  if (!API_BASE) {
    throw new Error('API base URL is not defined');
  }

  const url = new URL('/user/docs', API_BASE)

  if (search.trim() !== '') {
    url.searchParams.append('search', search.trim());
  }

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status}`);
  }

  const json = await response.json();

  try {
    const validated = await documentsSchema.validate(json, {
      abortEarly: false,
    });

    return validated;
  } catch (err: unknown) {
    if (err instanceof yup.ValidationError) {
      console.error('Ошибка валидации данных API:', err.errors);
      throw new Error('Неверный формат данных от сервера');
    }

    throw err;
  }
}
