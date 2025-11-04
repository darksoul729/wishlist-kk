package handlers

import "github.com/gofiber/fiber/v3"

func GetWishlist(c fiber.Ctx) error {
	wishlist := []fiber.Map{
		{"id": 1, "title": "Laptop ASUS ROG"},
		{"id": 2, "title": "Headset Logitech"},
	}
	return c.JSON(wishlist)
}
