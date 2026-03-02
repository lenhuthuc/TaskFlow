package main

import (
	"fmt"
	"log"
	"net/http"
	"simple-res-api/config"
	"simple-res-api/controllers"
	"simple-res-api/models"
	"simple-res-api/repository"
	"simple-res-api/routes"
	"simple-res-api/service"
	"simple-res-api/utils/validators"
	"time"

	"github.com/labstack/echo/v4/middleware"

	"github.com/labstack/echo/v4"
)

func main() {

	db := config.ConnectDB()
	err := db.AutoMigrate(&models.User{}, &models.Note{})
	if err != nil {
		log.Fatalf("LỖI GORM KHÔNG THỂ TẠO BẢNG: %v", err)
	} else {
		fmt.Println("GORM đã Migrate thành công tất cả các bảng!")
	}
	e := echo.New()
	e.Validator = validators.NewCustomValidator()

	e.Use(middleware.CORSWithConfig(
		middleware.CORSConfig{
			AllowOrigins: []string{"http://localhost:5173"},
			AllowHeaders: []string{
				echo.HeaderOrigin,
				echo.HeaderContentType,
				echo.HeaderAccept,
				echo.HeaderAuthorization},
		}))
	e.Use(middleware.RequestLoggerWithConfig(middleware.RequestLoggerConfig{
		LogStatus:   true,
		LogURI:      true,
		LogMethod:   true,
		LogLatency:  true,
		LogRemoteIP: true,
		LogValuesFunc: func(c echo.Context, v middleware.RequestLoggerValues) error {
			fmt.Printf("REQUEST: time=%v, remote_ip=%v, method=%v, uri=%v, status=%v, latency=%v\n",
				v.StartTime.Format(time.RFC3339),
				v.RemoteIP,
				v.Method,
				v.URI,
				v.Status,
				v.Latency,
			)
			return nil
		},
	}))
	e.Use(middleware.Recover())

	e.GET("/", func(c echo.Context) error {
		return c.JSON(
			http.StatusOK,
			map[string]string{
				"status": "ok",
			},
		)
	})
	api := e.Group("/api")
	repo_user := repository.NewUserRepository(db)
	user_service := service.NewUserService(repo_user)
	user_controller := controllers.NewUserController(user_service)
	routes.InitUserRoutes(api, user_controller)

	repo_note := repository.NewNoteRepository(db)
	note_service := service.NewNoteService(repo_note)
	note_controller := controllers.NewNoteController(note_service)
	routes.InitNoteRoutes(api, note_controller)

	e.Logger.Fatal(e.Start(":8080"))
}
