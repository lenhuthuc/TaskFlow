package service

import (
	"errors"
	"simple-res-api/dto"
	"simple-res-api/models"
	"simple-res-api/repository"
)

type NoteService struct {
	note_repo *repository.NoteRepository
}

func NewNoteService(r *repository.NoteRepository) *NoteService {
	return &NoteService{
		note_repo: r,
	}
}

func (s *NoteService) CreateNote(req dto.NoteRequest, userID int) error {
	note := req.ToModel(userID)
	return s.note_repo.CreateNote(note)
}

func (s *NoteService) GetAll(userID int) ([]models.Note, error) {
	return s.note_repo.GetAllNotesByUserID(userID)
}

func (s *NoteService) GetCompletedNotes(userID int) ([]models.Note, error) {
	return s.note_repo.GetNotesByStatus(userID, true)
}

func (s *NoteService) GetIncompleteNotes(userID int) ([]models.Note, error) {
	return s.note_repo.GetNotesByStatus(userID, false)
}
func (s *NoteService) Update(userID int, id int, req dto.NoteRequest) error {
	note, err := s.note_repo.GetNoteByID(id)
	if err != nil {
		return err
	}
	if note.UserID != uint(userID) {
		return errors.New("INVALID")
	}
	note.Title = req.Title
	note.Content = req.Content
	note.Completed = req.Completed
	return s.note_repo.UpdateNote(note)
}

func (s *NoteService) Delete(userID int, id int) error {
	note, err := s.note_repo.GetNoteByID(id)
	if err != nil {
		return err
	}
	if note.UserID != uint(userID) {
		return errors.New("INVALID")
	}
	return s.note_repo.DeleteNote(id)
}
