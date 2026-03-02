package controllers

import (
	"net/http"
	"simple-res-api/dto"
	"simple-res-api/service"
	"strconv"

	"github.com/labstack/echo/v4"
)

type NoteController struct {
	svc *service.NoteService
}

func NewNoteController(svc *service.NoteService) *NoteController {
	return &NoteController{
		svc: svc,
	}
}

func (ctrl *NoteController) GetAllNotes(c echo.Context) error {
	userID := c.Get("user_id").(int)
	notes, err := ctrl.svc.GetAll(userID)
	if err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Không thể lấy danh sách ghi chú"})
	}
	return c.JSON(http.StatusOK, notes)
}

func (ctrl *NoteController) GetCompletedNotes(c echo.Context) error {
	userID := c.Get("user_id").(int)

	notes, err := ctrl.svc.GetCompletedNotes(userID)
	if err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Lỗi server"})
	}
	return c.JSON(http.StatusOK, notes)
}

func (ctrl *NoteController) GetIncompleteNotes(c echo.Context) error {
	userID := c.Get("user_id").(int)

	notes, err := ctrl.svc.GetIncompleteNotes(userID)
	if err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Lỗi server"})
	}
	return c.JSON(http.StatusOK, notes)
}

func (ctrl *NoteController) Create(c echo.Context) error {
	req := new(dto.NoteRequest)
	if err := c.Bind(req); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Dữ liệu gửi lên không đúng định dạng"})
	}
	if err := c.Validate(req); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": err.Error()})
	}

	userID := c.Get("user_id").(int)
	if err := ctrl.svc.CreateNote(*req, userID); err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": err.Error()})
	}

	return c.JSON(http.StatusCreated, map[string]string{"message": "Đã tạo ghi chú thành công"})
}

func (ctrl *NoteController) UpdateNote(c echo.Context) error {
	req := new(dto.NoteRequest)
	id, _ := strconv.Atoi(c.Param("id"))
	if err := c.Bind(req); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Dữ liệu không hợp lệ"})
	}
	if err := c.Validate(req); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": err.Error()})
	}
	userID := c.Get("user_id").(int)
	if err := ctrl.svc.Update(userID, id, *req); err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Cập nhật thất bại"})
	}

	return c.JSON(http.StatusOK, map[string]string{"message": "Cập nhật thành công"})
}

func (ctrl *NoteController) DeleteNote(c echo.Context) error {
	id, _ := strconv.Atoi(c.Param("id"))
	userID := c.Get("user_id").(int)

	if err := ctrl.svc.Delete(userID, id); err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Xóa thất bại"})
	}

	return c.JSON(http.StatusOK, map[string]string{"message": "Xóa thành công"})
}
