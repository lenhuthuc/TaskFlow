package validators

import (
	"unicode"

	"github.com/go-playground/validator/v10"
)

type CustomValidator struct {
	Validator *validator.Validate
}

func (cv *CustomValidator) Validate(i interface{}) error {
	return cv.Validator.Struct(i)
}

func checkStrongPassword(fl validator.FieldLevel) bool {
	s := fl.Field().String()
	var (
		hasMinLen  = len(s) >= 8
		hasUpper   = false
		hasLower   = false
		hasNumber  = false
		hasSpecial = false
	)

	for _, char := range s {
		switch {
		case unicode.IsUpper(char):
			hasUpper = true
		case unicode.IsLower(char):
			hasLower = true
		case unicode.IsNumber(char):
			hasNumber = true
		case unicode.IsPunct(char):
			hasSpecial = true
		}
	}
	return hasMinLen && hasUpper && hasLower && hasNumber && hasSpecial
}

func NewCustomValidator() *CustomValidator {
	v := validator.New()

	// register custom rule matching the tag used in DTOs
	v.RegisterValidation("strong_password", checkStrongPassword)
	return &CustomValidator{
		Validator: v,
	}
}
