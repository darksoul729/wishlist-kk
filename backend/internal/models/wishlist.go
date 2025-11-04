package models

import (
	"time"

	"gorm.io/gorm"
)

type Wishlist struct {
	ID        uint           `gorm:"primaryKey" json:"id"`
	CreatedAt time.Time      `json:"created_at"`
	UpdatedAt time.Time      `json:"updated_at"`
	DeletedAt gorm.DeletedAt `gorm:"index" json:"deleted_at,omitempty"`

	Title  string `json:"title"`
	Image  string `json:"image"`
	Link   string `json:"link"`
	Status string `json:"status"`
}
