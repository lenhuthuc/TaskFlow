package dto

import "simple-res-api/models"

type NotePublic struct {
	ID        uint   `json:"id"`
	Title     string `json:"title" validate:"required"`
	Content   string `json:"content" validate:"required"`
	Completed bool   `json:"completed" validate:"required"`
}

func (res *NotePublic) ToDTO(note *models.Note) *NotePublic {
	return &NotePublic{
		ID:        note.ID,
		Title:     note.Title,
		Content:   note.Content,
		Completed: note.Completed,
	}
}
