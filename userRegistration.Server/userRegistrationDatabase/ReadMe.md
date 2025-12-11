# Open Package Manager Console in Visual Studio
# Make sure ProjectNameDatabase is selected as Default Project

# Step 1: Create migration
Add-Migration AddUserTable

# This creates a file in Migrations folder with Up() and Down() methods
# Up() = what to do when applying migration (create table)
# Down() = what to do when rolling back (drop table)

# Step 2: Apply migration to database
Update-Database

# This executes the SQL and creates the actual table in SQL Server

# ---
# INTERVIEW TIP: If they ask "what's a migration?"
# Answer: "A migration is a versioned change to the database schema. 
# It allows us to modify the database structure using C# code instead of 
# writing raw SQL, and keeps track of database changes over time."