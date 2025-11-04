package routes

import (
    "github.com/gofiber/fiber/v3"
    "wishlist-app/backend/internal/handlers"
)

func Register(app *fiber.App) {
    api := app.Group("/api")

    api.Get("/wishlist", handlers.GetAllWishlist)
    api.Post("/wishlist", handlers.AddWishlist)
    api.Put("/wishlist/:id", handlers.UpdateWishlist)
    api.Delete("/wishlist/:id", handlers.DeleteWishlist)
	api.Post("/upload", handlers.UploadFile)

}
