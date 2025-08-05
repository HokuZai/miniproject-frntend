import axios from "axios";
import { ILoginParams, IRegisterParams } from "../types/auth.types";

export async function LoginService(params: ILoginParams) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    const response = await axios.post(`${apiUrl}/api/auth/login`, {
      email: params.email,
      password: params.password,
    });

    return response;
  } catch (err: any) {
    if (axios.isAxiosError(err)) {
      throw err.response ?? err;
    }
    throw err;
  }
}

export async function RegisterService(params: IRegisterParams) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    const response = await axios.post(`${apiUrl}/api/auth/register`, {
      firsntame: params.firstname,
      lastname: params.lastname,
      email: params.email,
      password: params.password,
      role: params.role_id,
    });

    return response;
  } catch (err: any) {
    if (axios.isAxiosError(err)) {
      throw err.response?.data || err.message;
    }
    throw err;
  }
}
