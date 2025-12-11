/**
 * User API Interface
 * 
 * This defines the contract for all user-related operations.
 * Any implementation (REST, GraphQL, Mock, etc.) must implement this interface.
 */

export type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
};

export type CreateUserRequest = {
  firstName: string;
  lastName: string;
  email: string;
};

/**
 * Interface defining all user-related API operations
 * This is the abstraction layer - components don't know HOW data is fetched
 */
export interface IUserApi {
  /**
   * Fetch all users from the system
   * @returns Promise with array of users
   */
  getUsers(): Promise<User[]>;

  /**
   * Fetch a single user by ID
   * @param id - User ID
   * @returns Promise with user data
   */
  getUserById(id: number): Promise<User>;

  /**
   * Create a new user
   * @param userData - User data to create
   * @returns Promise with created user
   */
  createUser(userData: CreateUserRequest): Promise<User>;

  /**
   * Update an existing user
   * @param id - User ID to update
   * @param userData - Updated user data
   * @returns Promise with updated user
   */
  updateUser(id: number, userData: Partial<CreateUserRequest>): Promise<User>;

  /**
   * Delete a user
   * @param id - User ID to delete
   * @returns Promise resolving when deletion is complete
   */
  deleteUser(id: number): Promise<void>;
}

/**
 * UserApi - The abstraction layer
 * 
 * This class acts as a "pass-through" that delegates to the actual implementation.
 * 
 * WHY THIS PATTERN?
 * 1. Flexibility: You can swap implementations (REST, GraphQL, Mock) without changing components
 * 2. Testing: Easy to inject mock implementations for testing
 * 3. Consistency: Single point to add logging, error handling, caching
 * 4. Type Safety: Components work with this typed interface, not raw fetch calls
 */
export class UserApi<T extends IUserApi> implements IUserApi {
  constructor(private apiService: T) {}

  async getUsers(): Promise<User[]> {
    return this.apiService.getUsers();
  }

  async getUserById(id: number): Promise<User> {
    return this.apiService.getUserById(id);
  }

  async createUser(userData: CreateUserRequest): Promise<User> {
    return this.apiService.createUser(userData);
  }

  async updateUser(
    id: number,
    userData: Partial<CreateUserRequest>
  ): Promise<User> {
    return this.apiService.updateUser(id, userData);
  }

  async deleteUser(id: number): Promise<void> {
    return this.apiService.deleteUser(id);
  }
}
