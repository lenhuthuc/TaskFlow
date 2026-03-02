package dto

import (
	"simple-res-api/models"
)

type UserRegisterReq struct {
	Name            string `json:"name" validate:"required,min=2,max=8"`
	Email           string `json:"email" validate:"required,email"`
	Password        string `json:"password" validate:"required,strong_password"`
	ConfirmPassword string `json:"confirm_password" validate:"required,eqfield=Password"`
}

func (req *UserRegisterReq) ToModel(hashedPassword string) *models.User {
	return &models.User{
		Name:     req.Name,
		Email:    req.Email,
		Password: hashedPassword,
	}
}
