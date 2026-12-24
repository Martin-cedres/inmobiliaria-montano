'use client';

import { useEffect } from 'react';
import { trackPropertyEvent } from '@/utils/analytics';
import { trackConversionEvent } from '@/utils/telemetry';
import { Property } from '@/types/property';

interface PropertyTrackerProps {
  propertyId: string;
  property?: Property;
}

export function PropertyTracker({ propertyId, property }: PropertyTrackerProps) {
  useEffect(() => {
    if (typeof navigator !== 'undefined' && navigator.webdriver) return;

    const id = propertyId || property?.id;
    if (!id && !property) return;

    if (id) {
      try {
        const storageKey = `im_viewed_prop_${id}`;
        if (sessionStorage.getItem(storageKey)) return;
        sessionStorage.setItem(storageKey, '1');
      } catch {
        // Silencioso si sessionStorage no está disponible
      }
    }

    if (property) {
      trackConversionEvent({
        eventType: 'property_view',
        propertyId: id,
        pagePath: `/propiedad/${property.slug}`,
        propertySlug: property.slug,
        propertyCategory: property.category,
        propertyStatus: property.status,
        operation: property.operation,
        location: property.location.city || 'San José de Mayo',
      });
    } else if (id) {
      trackPropertyEvent(id, 'view');
    }
  }, [propertyId, property]);

  return null;
}

export function handleWhatsAppClickTrack(propertyId: string, property?: Property) {
  const id = propertyId || property?.id;
  if (property) {
    trackConversionEvent({
      eventType: 'whatsapp_click',
      propertyId: id,
      buttonPosition: 'property',
      pagePath: `/propiedad/${property.slug}`,
      propertySlug: property.slug,
      propertyCategory: property.category,
      propertyStatus: property.status,
      operation: property.operation,
      location: property.location.city || 'San José de Mayo',
    });
  } else if (id) {
    trackPropertyEvent(id, 'whatsapp_click');
  }
}

export function handleShareClickTrack(propertyId: string, property?: Property) {
  if (propertyId) {
    trackPropertyEvent(propertyId, 'share_click');
  }
}
