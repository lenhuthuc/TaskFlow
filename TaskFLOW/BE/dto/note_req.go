package dto

import "simple-res-api/models"

type NoteRequest struct {
	Title     string `json:"title" validate:"required"`
	Content   string `json:"content" validate:"required"`
	Completed bool   `json:"completed"`
}

func (req *NoteRequest) ToModel(userID int) *models.Note {
	return &models.Note{
		Title:     req.Title,
		Content:   req.Content,
		Completed: req.Completed,
		UserID:    uint(userID),
	}
}
