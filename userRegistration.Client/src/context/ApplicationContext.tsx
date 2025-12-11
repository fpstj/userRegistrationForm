import React from "react";
import { UserApi } from "../services/web-api/user-api";
import { UserRestApi } from "../services/web-api/rest/user-rest-api";

export type { User, CreateUserRequest } from "../services/web-api/user-api";

export interface ApplicationContextProps {
  userApi: UserApi<UserRestApi> | null;
}

export const ApplicationContext = React.createContext<ApplicationContextProps>({
  userApi: null,
} as ApplicationContextProps);
