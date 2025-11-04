package handlers

import (
	"github.com/gofiber/fiber/v3"
	"wishlist-app/backend/internal/database"
	"wishlist-app/backend/internal/models"
)

// ✅ Get all wishlists
func GetAllWishlist(c fiber.Ctx) error {
	var wishlists []models.Wishlist

	if err := database.DB.Find(&wishlists).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{"error": err.Error()})
	}

	return c.JSON(wishlists)
}

// ✅ Add new wishlist
func AddWishlist(c fiber.Ctx) error {
	var wishlist models.Wishlist

	if err := c.Bind().Body(&wishlist); err != nil {
		return c.Status(400).JSON(fiber.Map{"error": err.Error()})
	}

	if wishlist.Title == "" {
		return c.Status(400).JSON(fiber.Map{"error": "Title is required"})
	}

	if err := database.DB.Create(&wishlist).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{"error": err.Error()})
	}

	return c.Status(201).JSON(wishlist)
}

// ✅ Update wishlist
func UpdateWishlist(c fiber.Ctx) error {
	id := c.Params("id")
	var wishlist models.Wishlist

	if err := database.DB.First(&wishlist, id).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{"error": "Wishlist not found"})
	}

	if err := c.Bind().Body(&wishlist); err != nil {
		return c.Status(400).JSON(fiber.Map{"error": err.Error()})
	}

	if err := database.DB.Save(&wishlist).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{"error": err.Error()})
	}

	return c.JSON(wishlist)
}

// ✅ Delete wishlist
func DeleteWishlist(c fiber.Ctx) error {
	id := c.Params("id")
	var wishlist models.Wishlist

	if err := database.DB.First(&wishlist, id).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{"error": "Wishlist not found"})
	}

	if err := database.DB.Delete(&wishlist).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{"error": err.Error()})
	}

	return c.JSON(fiber.Map{"message": "Deleted successfully"})
}
