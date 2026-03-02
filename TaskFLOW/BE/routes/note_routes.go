package routes

import (
	"simple-res-api/controllers"
	"simple-res-api/middleware"

	"github.com/labstack/echo/v4"
)

func InitNoteRoutes(g *echo.Group, noteCtrl *controllers.NoteController) {
	noteGroup := g.Group("/notes")
	noteGroup.Use(middleware.JWTMiddleware)
	noteGroup.GET("", noteCtrl.GetAllNotes)
	noteGroup.GET("/completed", noteCtrl.GetCompletedNotes)
	noteGroup.GET("/incomplete", noteCtrl.GetIncompleteNotes)
	noteGroup.POST("", noteCtrl.Create)
	noteGroup.PUT("/:id", noteCtrl.UpdateNote)
	noteGroup.DELETE("/:id", noteCtrl.DeleteNote)
}
