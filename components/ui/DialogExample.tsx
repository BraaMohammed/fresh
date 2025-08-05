import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/Dialog';
import { useThemeColor } from '@/hooks/useThemeColor';

const DialogExample = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={[styles.title, { color: textColor }]}>
        Dialog Component Examples
      </Text>

      {/* Basic Dialog Example */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Open Basic Dialog</Text>
          </TouchableOpacity>
        </DialogTrigger>
        
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Welcome!</DialogTitle>
            <DialogDescription>
              This is a basic dialog component that works just like shadcn&apos;s dialog.
              It includes proper animations, backdrop handling, and accessibility features.
            </DialogDescription>
          </DialogHeader>
          
          <DialogFooter>
            <DialogClose asChild>
              <TouchableOpacity style={[styles.button, styles.secondaryButton]}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </DialogClose>
            
            <DialogClose asChild>
              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Continue</Text>
              </TouchableOpacity>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog Example */}
      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogTrigger>
          <TouchableOpacity style={[styles.button, styles.dangerButton]}>
            <Text style={styles.buttonText}>Delete Item</Text>
          </TouchableOpacity>
        </DialogTrigger>
        
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete the item
              and remove all associated data.
            </DialogDescription>
          </DialogHeader>
          
          <DialogFooter>
            <DialogClose asChild>
              <TouchableOpacity style={[styles.button, styles.secondaryButton]}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </DialogClose>
            
            <DialogClose asChild>
              <TouchableOpacity style={[styles.button, styles.dangerButton]}>
                <Text style={styles.buttonText}>Delete</Text>
              </TouchableOpacity>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Custom styled dialog */}
      <View style={styles.spacer} />
      <Text style={[styles.note, { color: textColor, opacity: 0.7 }]}>
        The dialog component supports:
        {'\n'}• Smooth animations and transitions
        {'\n'}• Theme-aware colors (light/dark mode)
        {'\n'}• Backdrop dismissal
        {'\n'}• Keyboard dismissal
        {'\n'}• Custom styling
        {'\n'}• Accessibility features
        {'\n'}• Trigger and close components
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    minWidth: 80,
  },
  secondaryButton: {
    backgroundColor: '#8E8E93',
  },
  dangerButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  spacer: {
    height: 20,
  },
  note: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: 20,
  },
});

export default DialogExample;
