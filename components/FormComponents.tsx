import { Control, FieldValues, Path } from 'react-hook-form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from './ui/input';

type CustomFormFieldProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  labelText?: string;
  placeholder?: string;
};

export function CustomFormField<T extends FieldValues>({
  name,
  control,
  labelText,
  placeholder,
}: CustomFormFieldProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className='text-sm font-medium text-foreground'>
            {labelText || name}
          </FormLabel>
          <FormControl>
            <Input
              id={`field-${String(name)}`}
              placeholder={placeholder}
              className='h-10 bg-background'
              {...field}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export type SelectOption = {
  value: string;
  label: string;
};

type CustomFormSelectProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  options: SelectOption[];
  labelText?: string;
};

export function CustomFormSelect<T extends FieldValues>({
  name,
  control,
  options,
  labelText,
}: CustomFormSelectProps<T>) {
  const labelMap = new Map(options.map((opt) => [opt.value, opt.label]));

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className='text-sm font-medium text-foreground'>
            {labelText || name}
          </FormLabel>
          <Select
            value={field.value}
            onValueChange={(val) => {
              if (val) field.onChange(val);
            }}
          >
            <SelectTrigger
              id={`select-${String(name)}`}
              className='h-10 w-full bg-background'
            >
              <SelectValue>
                {(value: string | null) =>
                  value ? labelMap.get(value) ?? value : 'Wybierz...'
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export default CustomFormSelect;