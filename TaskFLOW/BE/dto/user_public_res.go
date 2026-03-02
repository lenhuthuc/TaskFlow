package dto

import "simple-res-api/models"

type UserPublic struct {
	ID    uint         `json:"id"`
	Name  string       `json:"name"`
	Email string       `json:"email"`
	Notes []NotePublic `json:"notes"`
}

func (res *UserPublic) ToDTO(user *models.User) *UserPublic {
	notesPub := make([]NotePublic, 0, len(user.Notes))
	for _, note := range user.Notes {
		notesPub = append(notesPub, *new(NotePublic).ToDTO(&note))
	}
	return &UserPublic{
		ID:    user.ID,
		Name:  user.Name,
		Email: user.Email,
		Notes: notesPub,
	}
}
