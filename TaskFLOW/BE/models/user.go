package models

type User struct {
	ID       uint   `gorm:"primaryKey" json:"id"`
	Name     string `gorm:"size:255;not null;" json:"name"`
	Email    string `gorm:"unique;not null;" json:"email"`
	Password string `gorm:"not null" json:"-"`
	Notes    []Note `gorm:"foreignkey:UserID;constraint:OnDelete:CASCADE;" json:"notes"`
}
