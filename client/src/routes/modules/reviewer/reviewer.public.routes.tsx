import React from "react";
import { REVIEWER_ROUTES } from "@/constants/Routes/reviewer.routes";
import ReviewerPublicRoute from "../../guards/PublicRoute";
import { AppRoute } from "@/routes/route.types";

const ReviewerLogin = React.lazy(
  () => import("@/pages/Reviewer/ReviewerLogin/ReviewerLogin"),
);
const ReviewerForgotPassword = React.lazy(
  () => import("@/pages/Reviewer/ForgotPassword/ForgotPassword")
)

const VerifyForgotPassword = React.lazy(
  () => import('@/pages/Reviewer/ForgotPassword/VerifyForgotPassword')
)

const ResetPassword = React.lazy(
  () => import('@/pages/Reviewer/ForgotPassword/ResetPassword')
)

export const ReviewerPublicRoutes: AppRoute[] = [
  {
    path: REVIEWER_ROUTES.LOGIN,
    element: <ReviewerLogin />,
    guard: ReviewerPublicRoute,
  },
  {
    path : REVIEWER_ROUTES.FORGOT_PASSWORD,
    element: <ReviewerForgotPassword />,
    guard: ReviewerPublicRoute,
  },
  {
    path : REVIEWER_ROUTES.VERIFY_RESET_PASSWORD_OTP,
    element: <VerifyForgotPassword />,
    guard: ReviewerPublicRoute,
  },
  {
    path : REVIEWER_ROUTES.RESET_PASSWORD,
    element: <ResetPassword />,
    guard: ReviewerPublicRoute
  }
];
