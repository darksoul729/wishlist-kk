package main

import (
    "fmt"
    "log"
    "os"

    "github.com/gofiber/fiber/v3"
    "github.com/gofiber/fiber/v3/middleware/cors"
    "github.com/gofiber/fiber/v3/middleware/logger"
    "github.com/gofiber/fiber/v3/middleware/recover"

"wishlist-app/backend/internal/database"
"wishlist-app/backend/internal/models"
"wishlist-app/backend/internal/routes"

    "github.com/joho/godotenv"
)

func main() {
    // Load .env
    if err := godotenv.Load(); err != nil {
        log.Println("⚠️  No .env file found")
    }

    // Connect DB
    database.ConnectDB()

    // Auto migrate
    database.DB.AutoMigrate(&models.Wishlist{})

    app := fiber.New(fiber.Config{
        AppName: "Wishlist App API",
    })

    // Middleware
    app.Use(logger.New())
    app.Use(cors.New(cors.Config{
        AllowOrigins: []string{"http://localhost:5173"},
        AllowMethods: []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
    }))
    app.Use(recover.New())

    // Register routes
    routes.Register(app)

    port := os.Getenv("PORT")
    if port == "" {
        port = "8021"
    }

    fmt.Printf("✅ Server running on http://localhost:%s\n", port)
    log.Fatal(app.Listen(":" + port))
}
