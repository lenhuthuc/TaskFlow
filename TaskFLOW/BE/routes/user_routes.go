package routes

import (
	"simple-res-api/controllers"
	"simple-res-api/middleware"

	"github.com/labstack/echo/v4"
)

func InitUserRoutes(g *echo.Group, userCtrl *controllers.UserController) {
	userGroup := g.Group("/user")
	userGroup.POST("/login", userCtrl.Authentication)
	userGroup.POST("/register", userCtrl.Register)

	meGroup := userGroup.Group("/me")
	meGroup.Use(middleware.JWTMiddleware)
	meGroup.GET("/profile", userCtrl.GetProfile)
	meGroup.GET("/databoard", userCtrl.GetDataboard)
}
