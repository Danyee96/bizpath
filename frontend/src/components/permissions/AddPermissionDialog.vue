<template>
  <Dialog
    :visible="visible"
    modal
    :style="{ width: '500px' }"
    :closable="!isSubmitting"
    @update:visible="handleDialogChange"
  >
    <template #header>
      <div class="dialog-header">
        <div class="dialog-title">
          <i class="pi pi-key dialog-icon"></i>
          <span>{{ t('Add Permission') }}</span>
        </div>
        <p class="dialog-description">
          {{ t('Create a new permission to control access to features') }}
        </p>
      </div>
    </template>

    <div class="dialog-body">
      <form @submit.prevent="handleSubmit" class="permission-form">
        <!-- Permission Name Field -->
        <div class="form-field">
          <label for="permission_name" class="field-label">
            {{ t('Permission Name') }} <span class="required-marker">*</span>
          </label>
          <div class="input-container">
            <i class="pi pi-key field-icon"></i>
            <InputText
              id="permission_name"
              v-model="formValues.name"
              :placeholder="t('Enter permission name (e.g. view_users, edit_posts)')"
              :class="{ 'p-invalid': errors.name }"
              :disabled="isSubmitting"
              class="field-input w-full"
            />
          </div>
          <small v-if="errors.name" class="error-message">
            <i class="pi pi-exclamation-circle error-icon"></i>
            {{ errors.name }}
          </small>
          <small class="help-text">
            <i class="pi pi-info-circle info-icon"></i>
            {{ t('Use lowercase with underscores for consistent naming.') }}
          </small>
        </div>
      </form>
    </div>

    <template #footer>
      <Button
        :label="t('Cancel')"
        icon="pi pi-times"
        @click="handleDialogChange(false)"
        outlined
        :disabled="isSubmitting"
        class="cancel-button"
      />
      <Button
        :label="t('Create')"
        :icon="isSubmitting ? 'pi pi-spin pi-spinner' : 'pi pi-check'"
        @click="handleSubmit"
        :loading="isSubmitting"
        :disabled="isSubmitting"
        class="submit-button"
      />
    </template>
  </Dialog>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useToast } from 'primevue/usetoast';
import { useI18n } from 'vue-i18n';
import { z } from 'zod';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import Dialog from 'primevue/dialog';
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';
import RoleService from '@/service/RoleService';

const props = defineProps({
  visible: {
    type: Boolean,
    required: true
  }
});

const emit = defineEmits(['update:visible', 'permission-added']);

const { t } = useI18n();
const toast = useToast();

// Loading state
const isSubmitting = ref(false);

// Form schema using Zod
const formSchema = z.object({
  name: z.string()
    .min(3, t('Permission name must be at least 3 characters'))
    .max(50, t('Permission name cannot exceed 50 characters'))
});

// Form values
const formValues = reactive({
  name: '',
});

// Errors
const errors = reactive({
  name: '',
});

// Initialize form with vee-validate
const { setValues, resetForm } = useForm({
  validationSchema: toTypedSchema(formSchema),
  initialValues: formValues
});

// Helper function to handle validation errors
const handleValidationErrors = (serverErrors) => {
  let hasDisplayedError = false;
  
  // Update form errors with server validation messages
  for (const field in serverErrors) {
    if (field in errors) {
      errors[field] = serverErrors[field][0];
      
      // Display first error in toast
      if (!hasDisplayedError) {
        toast.add({
          severity: 'error',
          summary: t('Error'),
          detail: serverErrors[field][0],
          life: 5000
        });
        hasDisplayedError = true;
      }
    } else {
      // For any errors not matching our form fields
      toast.add({
        severity: 'error',
        summary: t('Error'),
        detail: serverErrors[field][0],
        life: 5000
      });
    }
  }
};

// Reset form values
const resetFormFields = () => {
  resetForm();
  formValues.name = '';
  Object.keys(errors).forEach(key => {
    errors[key] = '';
  });
};

// Validate form
const validateForm = () => {
  // Reset all errors
  Object.keys(errors).forEach(key => {
    errors[key] = '';
  });

  // Parse with Zod schema
  const result = formSchema.safeParse(formValues);
  
  if (!result.success) {
    // Extract error messages
    const zodErrors = result.error.flatten().fieldErrors;
    
    // Assign error messages to our reactive errors object
    Object.entries(zodErrors).forEach(([field, messages]) => {
      if (messages && messages.length > 0 && field in errors) {
        errors[field] = messages[0];
      }
    });
    
    return false;
  }
  
  return true;
};

// Handle form submission
const handleSubmit = async () => {
  if (!validateForm()) {
    // If validation fails, show a toast with the first error
    const firstError = Object.values(errors).find(error => error !== '');
    if (firstError) {
      toast.add({
        severity: 'error',
        summary: t('Validation Error'),
        detail: firstError,
        life: 5000
      });
    }
    return;
  }
  
  try {
    isSubmitting.value = true;
    
    const response = await RoleService.createPermission({
      name: formValues.name.trim()
    });
    
    if (response.success) {
      // Emit the event with the new permission data
      emit('permission-added', response.data);
      
      // Reset form after success
      resetFormFields();
      
      toast.add({
        severity: 'success',
        summary: t('Success'),
        detail: response.message || t('Permission created successfully'),
        life: 3000
      });
    } else if (response.errors) {
      // Handle validation errors
      handleValidationErrors(response.errors);
    } else {
      toast.add({
        severity: 'error',
        summary: t('Error'),
        detail: response.message || t('Failed to create permission'),
        life: 5000
      });
    }
  } catch (error) {
    console.error('Error creating permission:', error);
    
    // Try to extract validation errors from the response
    if (error?.response?.data) {
      const errorData = error.response.data;
      
      if (errorData.errors) {
        // Handle validation errors
        handleValidationErrors(errorData.errors);
      } else {
        // Handle generic error with message from response
        toast.add({
          severity: 'error',
          summary: t('Error'),
          detail: errorData.message || t('Failed to create permission'),
          life: 5000
        });
      }
    } else {
      const errorMessage = error?.message || t('Failed to create permission');
      toast.add({
        severity: 'error',
        summary: t('Error'),
        detail: errorMessage,
        life: 5000
      });
    }
  } finally {
    isSubmitting.value = false;
  }
};

// Handle dialog close
const handleDialogChange = (value) => {
  emit('update:visible', value);
  if (!value) {
    resetFormFields();
  }
};
</script>

<style scoped>
.dialog-header {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.dialog-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 1.125rem;
}

.dialog-icon {
  font-size: 1.25rem;
}

.dialog-description {
  color: #64748b;
  font-size: 0.875rem;
  margin: 0;
}

.dialog-body {
  padding: 1rem 0;
}

.permission-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.field-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #1a202c;
}

.required-marker {
  color: #ef4444;
}

.input-container {
  position: relative;
}

.field-icon {
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  color: #64748b;
  z-index: 1;
  font-size: 1rem;
}

.field-input {
  padding-left: 2.5rem !important;
  transition: all 0.2s ease;
}

.field-input:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
}

.error-message {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.75rem;
  font-weight: 500;
  color: #ef4444;
  margin: 0;
}

.error-icon {
  font-size: 0.875rem;
}

.help-text {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.75rem;
  color: #64748b;
  margin: 0;
}

.info-icon {
  font-size: 0.875rem;
}

:deep(.p-dialog-header) {
  padding: 1.5rem;
  border-bottom: 1px solid var(--surface-border);
}

:deep(.p-dialog-content) {
  padding: 0 1.5rem 1.5rem 1.5rem;
}

:deep(.p-dialog-footer) {
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--surface-border);
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}

.cancel-button {
  background-color: white;
  border: 1px solid rgba(226, 232, 240, 0.8);
  color: #64748b;
  transition: all 0.2s ease;
}

.cancel-button:hover {
  background-color: #f8fafc;
}

.submit-button {
  box-shadow: 0 2px 5px rgba(59, 130, 246, 0.3);
  transition: all 0.2s ease;
}

.submit-button:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 10px rgba(59, 130, 246, 0.4);
}

.submit-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
