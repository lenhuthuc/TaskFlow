package controllers

import (
	"net/http"
	"simple-res-api/dto"
	"simple-res-api/service"

	"github.com/labstack/echo/v4"
)

type UserController struct {
	svc *service.UserService
}

func NewUserController(svc *service.UserService) *UserController {
	return &UserController{
		svc: svc,
	}
}

func (ctrl *UserController) Register(c echo.Context) error {
	var req dto.UserRegisterReq
	if err := c.Bind(&req); err != nil {
		return c.JSON(
			http.StatusBadRequest,
			map[string]string{
				"error": "The uploaded data is not in the correct format.",
			},
		)
	}

	if err := c.Validate(req); err != nil {
		return c.JSON(
			http.StatusBadRequest,
			map[string]string{
				"error": err.Error(),
			},
		)
	}
	if err := ctrl.svc.Register(req); err != nil {
		return c.JSON(
			http.StatusInternalServerError,
			map[string]string{
				"erorr": "Registration process failed",
			},
		)
	}
	return c.JSON(
		http.StatusOK,
		map[string]string{
			"status": "Registration process successfull",
		},
	)
}

func (ctrl *UserController) Authentication(c echo.Context) error {
	var req dto.UserLogReq
	if err := c.Bind(&req); err != nil {
		return c.JSON(
			http.StatusBadRequest,
			map[string]string{
				"error": "The uploaded data is not in the correct format.",
			},
		)
	}
	if err := c.Validate(req); err != nil {
		return c.JSON(
			http.StatusBadRequest,
			map[string]string{
				"error": err.Error(),
			},
		)
	}

	token, err := ctrl.svc.Login(req)
	if err != nil {
		return c.JSON(
			http.StatusUnauthorized,
			map[string]string{
				"error": err.Error(),
			},
		)
	}

	return c.JSON(
		http.StatusOK,
		map[string]string{
			"token": token,
		},
	)
}

func (ctrl *UserController) GetProfile(c echo.Context) error {
	id := c.Get("user_id").(int)
	user, err := ctrl.svc.GetProfile(id)
	if err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{
			"error": "User not found",
		})
	}
	return c.JSON(http.StatusOK, user)
}

func (ctrl *UserController) GetDataboard(c echo.Context) error {
	id := c.Get("user_id").(int)
	user, err := ctrl.svc.GetUserWithNotes(id)
	if err != nil {
		return c.JSON(
			http.StatusNotFound,
			map[string]string{
				"error": "Server error",
			},
		)
	}
	return c.JSON(http.StatusOK, user)
}
