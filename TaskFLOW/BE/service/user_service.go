package service

import (
	"errors"
	"log"
	"os"
	"simple-res-api/dto"
	"simple-res-api/repository"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"github.com/joho/godotenv"
	"golang.org/x/crypto/bcrypt"
)

type UserService struct {
	user_repo *repository.UserRepository
}

func NewUserService(r *repository.UserRepository) *UserService {
	return &UserService{
		user_repo: r,
	}
}

func (s *UserService) Register(req dto.UserRegisterReq) error {
	if req.Password != req.ConfirmPassword {
		return errors.New("Password isn't match to each others")
	}
	exists, _ := s.user_repo.CheckEmailExists(req.Email)
	if exists {
		return errors.New("email already exists")
	}

	hashed, _ := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)

	user := req.ToModel(string(hashed))
	return s.user_repo.CreateUser(user)
}

func (s *UserService) Login(req dto.UserLogReq) (string, error) {
	err := godotenv.Load()
	if err != nil {
		log.Fatal(".env file can't be read")
	}
	var jwtSecrey = []byte(os.Getenv("JWT_SECRET"))
	email := req.Email
	password := req.Password
	user, err := s.user_repo.GetUserByEmail(email)

	if err != nil {
		return "", errors.New("Email/password isn't correct")
	}

	if err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(password)); err != nil {
		return "", errors.New("Email/password isn't correct")
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"user_id": user.ID,
		"exp":     time.Now().Add(time.Hour * 72).Unix(),
	})
	return token.SignedString(jwtSecrey)
}

func (s *UserService) GetProfile(userID int) (dto.UserPublic, error) {
	var user_pub dto.UserPublic
	user, err := s.user_repo.GetUserByID(userID)
	if err != nil {
		return user_pub, err
	}

	return *user_pub.ToDTO(user), err
}

func (s *UserService) GetUserWithNotes(userID int) (dto.UserPublic, error) {
	var userPub dto.UserPublic
	user, err := s.user_repo.GetUserWithNotes(userID)
	if err != nil {
		return userPub, err
	}
	userPub = *userPub.ToDTO(user)
	return userPub, err
}
