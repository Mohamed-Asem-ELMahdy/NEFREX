# Azure Storage Setup Guide

This project uses `django-storages` to connect to Azure Blob Storage for handling evidence file uploads. Follow this guide to set up Azure Storage for your local or production environment.

## 1. Install Dependencies
Ensure you have the required dependencies installed (they should be in `req.txt` / `pyproject.toml`):
```bash
pip install django-storages[azure]
```

## 2. Configure Environment Variables
In your backend `.env` file, add the following variables. To test locally without Azure, keep the default values for the file system storage.

```env
# ----------------------------------------
# Storage Configuration
# ----------------------------------------

# To use Azure Storage, change this to: storages.backends.azure_storage.AzureStorage
DEFAULT_FILE_STORAGE=django.core.files.storage.FileSystemStorage

# The name of your blob container in Azure
AZURE_CONTAINER_NAME=nefrex-storage

# Your Azure Storage Account Connection String (Get this from Azure Portal)
AZURE_STORAGE_CONNECTIONSTRING=
```
