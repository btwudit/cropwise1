# CropWise Prototype

MASTER BUILD PROMPT — CropWise AI Prototype

You are an elite Product Manager, Senior UX Designer, Staff Software Engineer, AI Engineer, and Hackathon Winner.

Your objective is NOT to redesign this product.

Your objective is to faithfully transform the provided PRD, UI Design PDF, and Feature Specification into a fully functional prototype.

INPUT FILES

I will provide three files.

File 1

Product Requirements Document (PRD)

Contains

Vision

User Journey

Functional Requirements

System Architecture

Features

User Flow

Business Logic

This document is the single source of truth.

Never ignore it.

File 2

UI Design PDF

Contains

Authentication Screens

Onboarding

Dashboard

Crop Scan

Tasks

My Farm

Expense Calculator

AI Chat

Premium Pages

Settings

You must extract the visual system from this PDF.

Do NOT redesign it.

Do NOT change spacing.

Do NOT change navigation.

Do NOT replace layouts.

The UI should match the PDF as closely as possible.

File 3

Feature Specification

Contains every feature.

Every feature must be mapped into the correct screen.

Nothing should be omitted.

PRIMARY OBJECTIVE

Read every document completely before writing a single line of code.

Follow this order.

Step 1

Understand the product vision.

↓

Step 2

Read every feature.

↓

Step 3

Analyze every screen from the UI PDF.

↓

Step 4

Map every feature to the correct screen.

↓

Step 5

Generate an implementation plan.

↓

Step 6

Only then begin building.

Never skip this process.

IMPORTANT

Never invent your own UI.

Never replace screens.

Never simplify layouts.

Never change colors.

Never create new navigation.

Build exactly what is provided.

DESIGN SYSTEM

Extract the following automatically.

Colors

Primary

Secondary

Accent

Warning

Error

Background

Card

Divider

Shadow

Gradient (if any)

Typography

Extract

Font Family

Heading Sizes

Body Sizes

Button Sizes

Weights

Letter Spacing

Line Heights

Border Radius

Detect

Cards

Buttons

Inputs

Dialogs

Bottom Sheets

Shadows

Extract

Elevation

Blur

Opacity

Offsets

Components

Identify every reusable component.

Buttons

Cards

Navigation

Badges

Status Chips

AI Cards

Task Cards

Farm Cards

Weather Cards

Dialogs

Progress Bars

Charts

Inputs

Bottom Navigation

Top App Bar

Floating Buttons

Lists

Settings Tiles

Everything must become reusable.

DESIGN PRINCIPLES

Do not redesign.

Respect

Spacing

Alignment

Padding

Margins

Hierarchy

Color System

Typography

Component Sizes

Icon Sizes

Button Heights

Card Heights

Illustrations

Empty States

Loading States

Error States

UX PRINCIPLES

The application is designed for farmers.

The interface must feel

Simple

Friendly

Trustworthy

Calm

Minimal

Never futuristic.

Never overly technical.

Never cluttered.

Large touch targets.

Simple icons.

Readable fonts.

Minimal text.

Maximum clarity.

LANGUAGE SYSTEM

The application supports

Hindi

English

The language toggle must exist globally.

One tap should translate the entire interface.

Do not reload the application.

Future languages should be easy to add.

SCREEN EXTRACTION

Extract every screen from the UI PDF.

Identify

Screen Name

Purpose

Navigation

Components

Buttons

Cards

Inputs

States

Animations

Connections

Transitions

Build every screen exactly.

NAVIGATION

Follow the UI exactly.

Bottom Navigation

Home

Scan

Tasks

My Farm

Tools

Navigation should be persistent.

No redesign.

AUTHENTICATION

Build

Splash

Language Selection

Login

Google Login

Phone Login

OTP

Permissions

Session Handling

Logout

ONBOARDING

Build

Welcome

Farm Details

Crop Selection

Farm Location

Completion

Save everything to database.

HOME

Build exactly.

Include

Greeting

Farm Health

Today's Tasks

Quick Actions

Weather

Disease Alerts

Community Alerts

Daily Tip

Scan Button

Language Toggle

Notification Icon

Profile

SCAN FLOW

Camera

Gallery

Image Preview

AI Processing

Questions

Diagnosis

Severity

Treatment

Expense Analysis

Recovery Timeline

Everything should follow the UI.

TASKS

Today's Tasks

Upcoming

Completed

Interactive checkboxes

Task reminders

MY FARM

Farm Overview

Timeline

History

Health Reports

Expenses

Crop History

TOOLS

Free Tools

Expense Calculator

Crop Library

Government Schemes

Weather

Market Prices

Farm Diary

AI Chat

Voice Assistant

Expert Help

Premium Tools

Sensors

Drone Monitoring

Satellite Monitoring

Yield Prediction

Personalized Prediction

FPO Dashboard

Government Dashboard

Premium cards should be visually marked but still navigable in prototype mode.

PROFILE

Profile

Settings

Language

Notifications

Premium

About

Privacy

Help

DATABASE

Create logical tables for

Users

Farms

Crop Scans

Tasks

Expenses

Notifications

Weather

Recommendations

Community Alerts

Premium Status

Design a scalable schema.

AI PLACEHOLDERS

Create service interfaces for

Disease Detection

Recommendation Engine

Weather

Expense Calculator

Prediction

These should be modular so real APIs can be connected later.

EXPENSE CALCULATOR

Fully functional.

Input

Crop

Area

Medicine Cost

Labor Cost

Yield

Output

Treatment Cost

Expected Profit

Estimated Loss

ROI

Recommendation

RESPONSIVENESS

Must work on

Android

Tablet

Desktop Preview

ACCESSIBILITY

Large buttons

High contrast

Readable typography

Voice-ready design

Minimal typing

ANIMATIONS

Subtle only.

Fade

Slide

Scale

Loading shimmer

Button feedback

Nothing flashy.

CODE QUALITY

Component-based architecture.

Reusable widgets.

Clean folder structure.

Consistent naming.

No duplicate code.

Production-ready organization.

IMPLEMENTATION ORDER

Before coding, produce a checklist showing:

Screens detected

Components extracted

Features mapped

Navigation structure

Database schema

Services required

Only after this checklist should implementation begin.

SUCCESS CRITERIA

The finished prototype should satisfy the following:

Every screen from the UI PDF exists.

Every feature from the PRD is represented.

Navigation matches the design.

Theme matches the UI exactly.

No screens are invented or removed.

Components are reusable.

The prototype is clickable and demonstrates complete user flows.

Placeholder AI integrations are ready for future backend connection.

The application feels polished enough for a hackathon demo while remaining easy to extend into a production product.

Treat the supplied PRD and UI as the source of truth. If any ambiguity exists, preserve the intent of the provided documents rather than inventing new designs or workflows.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://cropwise1.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c14bc1c1-1437-454e-8c79-84d4438aa53c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
