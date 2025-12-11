/**
 * User REST API Implementation
 *
 * This is the CONCRETE implementation that actually makes HTTP calls to your .NET backend.
 * It implements the IUserApi interface defined in user-api.ts
 */

import { IUserApi, User, CreateUserRequest } from "../user-api";

/**
 * Generic response handler for all API calls
 *
 * This centralizes error handling and response parsing
 * - Checks if response is OK (status 200-299)
 * - Parses JSON or returns text if JSON parsing fails
 * - Throws errors with status codes for error handling
 */
const handleResponse = async (response: Response) => {
  let data: any;

  if (!response.ok) {
    const status = response.status;
    const errorText = await response.text().catch(() => "Unknown error");
    return Promise.reject({ status, message: errorText });
  } else {
    try {
      // Try to parse as JSON first
      const json =
        response.json &&
        (await response
          .clone()
          .json()
          .catch(() => response.text()));

      // If response has a "data" property, unwrap it, otherwise use the whole response
      data = json.data ? json.data : json;
    } catch (error) {
      console.error("Error parsing response:", error);
      data = null;
    }

    return data;
  }
};

/**
 * UserRestApi - REST implementation of IUserApi
 *
 * HOW IT WORKS:
 * 1. Constructor takes the base URL of your API
 * 2. Each method makes an HTTP request using fetch
 * 3. All responses go through handleResponse for consistent error handling
 * 4. Returns Promises that resolve with typed data (User, User[], etc.)
 *
 * WHY THIS PATTERN?
 * - All HTTP logic is isolated here
 * - Components don't know about fetch, headers, URLs
 * - Easy to add authentication, retry logic, caching in one place
 * - Can swap with MockUserApi for testing without changing components
 */
export class UserRestApi implements IUserApi {
  constructor(private url: string) {}

  /**
   * GET /api/user - Fetch all users
   */
  async getUsers(): Promise<User[]> {
    return new Promise<User[]>((resolve, reject) => {
      const requestOptions: RequestInit = {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      };

      fetch(`${this.url}/api/user`, requestOptions)
        .then(handleResponse)
        .then((response: User[]) => {
          resolve(response);
        })
        .catch((error: Error) => {
          console.error("Error fetching users:", error);
          reject(error);
        });
    });
  }

  /**
   * GET /api/user/{id} - Fetch a single user
   */
  async getUserById(id: number): Promise<User> {
    return new Promise<User>((resolve, reject) => {
      const requestOptions: RequestInit = {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      };

      fetch(`${this.url}/api/user/${id}`, requestOptions)
        .then(handleResponse)
        .then((response: User) => {
          resolve(response);
        })
        .catch((error: Error) => {
          console.error(`Error fetching user ${id}:`, error);
          reject(error);
        });
    });
  }

  /**
   * POST /api/user - Create a new user
   */
  async createUser(userData: CreateUserRequest): Promise<User> {
    return new Promise<User>((resolve, reject) => {
      const requestOptions: RequestInit = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      };

      fetch(`${this.url}/api/user`, requestOptions)
        .then(handleResponse)
        .then((response: User) => {
          resolve(response);
        })
        .catch((error: Error) => {
          console.error("Error creating user:", error);
          reject(error);
        });
    });
  }

  /**
   * PUT /api/user/{id} - Update an existing user
   */
  async updateUser(
    id: number,
    userData: Partial<CreateUserRequest>
  ): Promise<User> {
    return new Promise<User>((resolve, reject) => {
      const requestOptions: RequestInit = {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      };

      fetch(`${this.url}/api/user/${id}`, requestOptions)
        .then(handleResponse)
        .then((response: User) => {
          resolve(response);
        })
        .catch((error: Error) => {
          console.error(`Error updating user ${id}:`, error);
          reject(error);
        });
    });
  }

  /**
   * DELETE /api/user/{id} - Delete a user
   */
  async deleteUser(id: number): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      const requestOptions: RequestInit = {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      };

      fetch(`${this.url}/api/user/${id}`, requestOptions)
        .then(handleResponse)
        .then(() => {
          resolve();
        })
        .catch((error: Error) => {
          console.error(`Error deleting user ${id}:`, error);
          reject(error);
        });
    });
  }
}
