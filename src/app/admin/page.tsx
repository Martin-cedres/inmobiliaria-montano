'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Property, PropertyStatus, PropertyCategory, OperationType } from '@/types/property';
import { UserSessionPayload } from '@/types/user';
import { ConversionFunnelSummary } from '@/types/telemetry';
import { 
  Plus, Trash2, Eye, Edit3, CheckCircle2, Sparkles, Search, 
  RefreshCw, AlertCircle, Building2, Key, Tag, MessageCircle, 
  Flame, TrendingUp, ArrowUpDown, Users, LogOut, ShieldCheck, Shield, Zap,
  Copy, Share2, Filter, Check, ImageIcon, MapPin, Radar,
  GripVertical, ArrowUp, ArrowDown, Save, RotateCcw
} from 'lucide-react';
import { FlyerGeneratorModal } from '@/components/admin/FlyerGeneratorModal';
import { SocialPublisherModal } from '@/components/admin/SocialPublisherModal';
import {
  buildClosureSocialCaptureCopy,
  isClosedOrReservedStatus,
} from '@/components/admin/flyer-templates/closurePresets';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [properties, setProperties] = useState<Property[]>([]);
  const [telemetry, setTelemetry] = useState<ConversionFunnelSummary | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRevalidating, setIsRevalidating] = useState<boolean>(false);
  const [isMigratingSlugs, setIsMigratingSlugs] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'todos' | 'venta' | 'alquiler' | 'disponible' | 'reservado' | 'vendido'>('todos');
  const [categoryFilter, setCategoryFilter] = useState<string>('todos');
  const [sortBy, setSortBy] = useState<'recent' | 'views' | 'whatsapp' | 'conversion'>('recent');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<UserSessionPayload | null>(null);
  const [isAuthChecking, setIsAuthChecking] = useState<boolean>(true);
  const [selectedFlyerProperty, setSelectedFlyerProperty] = useState<Property | null>(null);
  const [selectedSocialProperty, setSelectedSocialProperty] = useState<Property | null>(null);
  const [hasOrderChanged, setHasOrderChanged] = useState<boolean>(false);
  const [isSavingOrder, setIsSavingOrder] = useState<boolean>(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const moveProperty = (fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex || toIndex < 0 || toIndex >= properties.length) return;
    const updated = [...properties];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);
    setProperties(updated);
    setHasOrderChanged(true);
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    setDragOverIndex(index);
  };

  const handleDrop = (dropIndex: number) => {
    if (draggedIndex === null) return;
    moveProperty(draggedIndex, dropIndex);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleSaveOrder = async () => {
    setIsSavingOrder(true);
    try {
      const orderedIds = properties.map((p) => p.id);
      const res = await fetch('/api/admin/properties/reorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderedIds }),
      });
      const data = await res.json();
      if (data.success) {
        setHasOrderChanged(false);
        showToast('✅ ¡Orden de vidriera guardado y sincronizado con éxito!');
        fetch('/api/revalidate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ secret: 'montano_revalidate_secret_2026' }),
        }).catch(() => null);
      } else {
        showToast(data.error || 'Error al guardar el nuevo orden');
      }
    } catch {
      showToast('Error de conexión al guardar el orden');
    } finally {
      setIsSavingOrder(false);
    }
  };

  const handleResetOrder = async () => {
    if (!confirm('¿Deseas restablecer el orden de todas las propiedades a su fecha original de publicación (más nuevo primero)?')) {
      return;
    }
    setIsSavingOrder(true);
    try {
      const res = await fetch('/api/admin/properties/reorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reset: true }),
      });
      const data = await res.json();
      if (data.success) {
        setHasOrderChanged(false);
        showToast('↺ ¡Catálogo restablecido al orden cronológico por fecha!');
        fetchProperties();
      } else {
        showToast(data.error || 'Error al restablecer orden');
      }
    } catch {
      showToast('Error de conexión al restablecer orden');
    } finally {
      setIsSavingOrder(false);
    }
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleRevalidateCache = async () => {
    setIsRevalidating(true);
    try {
      const response = await fetch('/api/revalidate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret: 'montano_revalidate_secret_2026' }),
      });
      const data = await response.json();
      if (data.success) {
        showToast('⚡ Caché Edge (Vercel) e ISR revalidados con éxito');
        fetchProperties();
      } else {
        showToast('Error al revalidar caché');
      }
    } catch {
      showToast('Error de red al revalidar caché');
    } finally {
      setIsRevalidating(false);
    }
  };

  const handleMigrateSlugs = async () => {
    if (!confirm('¿Deseas normalizar y actualizar todos los slugs SEO en la base de datos de producción? Los enlaces antiguos seguirán funcionando con redirección 301/308.')) {
      return;
    }
    setIsMigratingSlugs(true);
    try {
      const response = await fetch('/api/admin/migrate-slugs', { method: 'POST' });
      const data = await response.json();
      if (data.success) {
        showToast(`✅ ${data.message}`);
        fetchProperties();
      } else {
        showToast(data.error || 'Error al migrar slugs');
      }
    } catch {
      showToast('Error de red al sincronizar slugs');
    } finally {
      setIsMigratingSlugs(false);
    }
  };

  const fetchProperties = async () => {
    setIsLoading(true);
    try {
      const [resProps, resTel] = await Promise.all([
        fetch('/api/properties?fresh=1', { cache: 'no-store' }),
        fetch('/api/admin/telemetry'),
      ]);

      const resultProps = await resProps.json();
      if (resultProps.success && Array.isArray(resultProps.data)) {
        setProperties(resultProps.data);
      }

      try {
        const resultTel = await resTel.json();
        if (resultTel.success && resultTel.conversions) {
          setTelemetry(resultTel.conversions);
        }
      } catch {
        // Silencioso
      }
    } catch (error) {
      console.error('Error cargando datos del panel:', error);
      showToast('Error de conexión al cargar datos');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.user) {
          setCurrentUser(data.user);
          setIsAuthChecking(false);
          fetchProperties();
        } else {
          router.replace('/login');
        }
      })
      .catch(() => {
        router.replace('/login');
      });
  }, [router]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.replace('/login');
    } catch {
      window.location.href = '/login';
    }
  };

  const handleStatusChange = async (id: string, codeRef: string, newStatus: PropertyStatus) => {
    setUpdatingId(id);
    try {
      const response = await fetch(`/api/properties/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();
      if (data.success) {
        setProperties((prev) =>
          prev.map((p) => (p.id === id ? { ...p, status: newStatus } : p))
        );
        showToast(`¡Estado de Ref. #${codeRef} actualizado a "${newStatus.toUpperCase()}"!`);
      } else {
        showToast(`Error: ${data.error || 'No se pudo actualizar el estado'}`);
      }
    } catch (error) {
      console.error('Error al actualizar estado:', error);
      showToast('Ocurrió un error al intentar cambiar el estado');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: string, codeRef: string) => {
    if (confirm(`¿Estás seguro de que deseas eliminar permanentemente la propiedad Ref. #${codeRef}?`)) {
      try {
        const response = await fetch(`/api/properties/${id}`, {
          method: 'DELETE',
        });
        const data = await response.json();
        if (data.success) {
          setProperties((prev) => prev.filter((p) => p.id !== id));
          showToast(`¡Propiedad Ref. #${codeRef} eliminada correctamente!`);
        } else {
          showToast('Error al eliminar la propiedad');
        }
      } catch (error) {
        console.error('Error al eliminar:', error);
        showToast('Error de conexión al eliminar la propiedad');
      }
    }
  };

  const handleCopyWhatsAppSnippet = (prop: Property) => {
    const publicBase =
      process.env.NEXT_PUBLIC_SITE_URL || 'https://www.inmobiliariamontano.uy';

    if (isClosedOrReservedStatus(prop.status)) {
      const closure = buildClosureSocialCaptureCopy(prop, publicBase);
      navigator.clipboard.writeText(closure.shareMessage);
      setCopiedId(prop.id);
      showToast(
        `📋 ¡Link de cierre (${closure.outcome}) Ref. #${prop.codeRef} copiado con tarjeta OG y banda!`
      );
      setTimeout(() => setCopiedId(null), 2500);
      return;
    }

    const link = `${publicBase}/propiedad/${prop.slug}`;
    
    let priceText = `${prop.price.currency} ${prop.price.amount.toLocaleString('es-UY')}`;
    if (prop.price.priceMode === 'consultar') priceText = 'A consultar';
    if (prop.price.priceMode === 'reservado') priceText = 'Reservado';
    if (prop.price.priceMode === 'desde') priceText = `Desde ${prop.price.currency} ${prop.price.amount.toLocaleString('es-UY')}`;

    const featuresList = [];
    if (prop.features?.bedrooms) featuresList.push(`${prop.features.bedrooms} dorm.`);
    if (prop.features?.bathrooms) featuresList.push(`${prop.features.bathrooms} baños`);
    if (prop.features?.builtAreaM2) featuresList.push(`${prop.features.builtAreaM2} m² edif.`);
    if (prop.features?.plotAreaM2) featuresList.push(`${prop.features.plotAreaM2} m² solar`);
    if (prop.features?.hectaresAmount) featuresList.push(`${prop.features.hectaresAmount} Ha`);

    const snippet = `🏡 *INMOBILIARIA MONTAÑO* - Ref. #${prop.codeRef}
📍 *${prop.title}*
📍 *Ubicación:* ${prop.location.neighborhood}, San José de Mayo
🏷️ *Operación:* ${prop.operation.toUpperCase()} | ${prop.category.toUpperCase()}
💵 *Precio:* ${priceText}
${featuresList.length > 0 ? `✨ *Comodidades:* ${featuresList.join(' · ')}\n` : ''}
🔗 *Ver fotos y ficha completa:*
${link}`;

    navigator.clipboard.writeText(snippet);
    setCopiedId(prop.id);
    showToast(`📋 ¡Ficha de Ref. #${prop.codeRef} copiada al portapapeles para WhatsApp!`);
    setTimeout(() => setCopiedId(null), 2500);
  };

  if (isAuthChecking) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-slate-400 text-sm font-medium">Verificando sesión...</p>
      </div>
    );
  }

  // Executive Metrics KPIs
  const totalCount = properties.length;
  const legacyViews = properties.reduce((acc, p) => acc + (p.viewsCount || 0), 0);
  const legacyWhatsApp = properties.reduce((acc, p) => acc + (p.whatsappClicksCount || 0), 0);

  const totalViews = telemetry ? telemetry.totalViews : legacyViews;
  const totalPropertyViews = telemetry ? telemetry.totalPropertyViews : legacyViews;
  const totalPageViews = telemetry ? telemetry.totalPageViews : 0;

  const totalWhatsAppClicks = telemetry ? telemetry.totalWhatsappClicks : legacyWhatsApp;
  const propertyWhatsAppClicks = telemetry ? telemetry.propertyWhatsappClicks : legacyWhatsApp;
  const generalWhatsAppClicks = telemetry ? telemetry.generalWhatsappClicks : 0;
  
  // Top Property calculation
  const sortedByInterests = [...properties].sort(
    (a, b) => (b.whatsappClicksCount || 0) - (a.whatsappClicksCount || 0) || (b.viewsCount || 0) - (a.viewsCount || 0)
  );
  const topProperty = sortedByInterests.length > 0 && (sortedByInterests[0].whatsappClicksCount || 0) > 0 ? sortedByInterests[0] : null;

  // Filtered & Sorted properties
  const filteredProperties = properties.filter((p) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = (
      p.codeRef.toLowerCase().includes(query) ||
      p.title.toLowerCase().includes(query) ||
      p.location.neighborhood.toLowerCase().includes(query) ||
      p.operation.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );

    if (!matchesSearch) return false;

    // Filter by quick status/operation
    if (statusFilter === 'venta' && p.operation !== 'venta') return false;
    if (statusFilter === 'alquiler' && p.operation !== 'alquiler') return false;
    if (statusFilter === 'disponible' && p.status !== 'disponible' && p.status !== 'nuevo') return false;
    if (statusFilter === 'reservado' && p.status !== 'reservado') return false;
    if (statusFilter === 'vendido' && p.status !== 'vendido' && p.status !== 'alquilado') return false;

    // Filter by Category
    if (categoryFilter !== 'todos' && p.category !== categoryFilter) return false;

    return true;
  });

  if (sortBy === 'views') {
    filteredProperties.sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0));
  } else if (sortBy === 'whatsapp') {
    filteredProperties.sort((a, b) => (b.whatsappClicksCount || 0) - (a.whatsappClicksCount || 0));
  } else if (sortBy === 'conversion') {
    filteredProperties.sort((a, b) => {
      const convA = (a.viewsCount || 0) > 0 ? ((a.whatsappClicksCount || 0) / (a.viewsCount || 1)) : 0;
      const convB = (b.viewsCount || 0) > 0 ? ((b.whatsappClicksCount || 0) / (b.viewsCount || 1)) : 0;
      return convB - convA;
    });
  }

  const isReorderable = sortBy === 'recent' && !searchQuery.trim() && statusFilter === 'todos' && categoryFilter === 'todos';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative">
      <Header />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#350A2F] text-amber-300 px-5 py-3.5 rounded-2xl shadow-2xl border border-purple-400/30 flex items-center space-x-3 text-xs sm:text-sm font-bold animate-in slide-in-from-bottom-4 duration-300">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* User Session Bar */}
        {currentUser && (
          <div className="bg-slate-900 text-white p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4 border border-slate-800 shadow-md">
            <div className="flex items-center gap-3">
              {currentUser.image ? (
                <img
                  src={currentUser.image}
                  alt={currentUser.name}
                  className="w-10 h-10 rounded-full object-cover border border-amber-500/40"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center font-bold text-sm">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm">{currentUser.name}</span>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      currentUser.role === 'superadmin'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                    }`}
                  >
                    <ShieldCheck className="w-3 h-3" />
                    {currentUser.role}
                  </span>
                </div>
                <div className="text-xs text-slate-400 font-mono">{currentUser.email}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/admin/mercado"
                className="flex items-center gap-2 bg-[#5E1754] hover:bg-[#7A1E6E] text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow-xs transition-all"
              >
                <Radar className="w-4 h-4 text-orange-400" />
                <span>Inteligencia Mercado</span>
              </Link>
              <Link
                href="/admin/seo-conversiones"
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all"
              >
                <TrendingUp className="w-4 h-4 text-orange-400" />
                <span>SEO & Conversiones</span>
              </Link>
              {currentUser.role === 'superadmin' && (
                <Link
                  href="/admin/usuarios"
                  className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/30 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all"
                >
                  <Users className="w-4 h-4 text-amber-400" />
                  <span>Gestionar Usuarios</span>
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-950/60 hover:bg-red-900/80 text-red-300 border border-red-800/40 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Cerrar Sesión</span>
              </button>
            </div>
          </div>
        )}

        {/* Barra Rápida de Módulos */}
        <div className="bg-white p-2 sm:p-2.5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-2 overflow-x-auto text-xs font-bold">
          <Link
            href="/admin"
            className="flex items-center gap-1.5 bg-[#5E1754] text-white px-3.5 py-2 rounded-xl shadow-xs shrink-0"
          >
            <Building2 className="w-4 h-4 text-orange-400" />
            <span>1. Catálogo Inmuebles</span>
          </Link>
          <Link
            href="/admin/nueva"
            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-xl transition-all shrink-0"
          >
            <Plus className="w-4 h-4 text-[#E85D04]" />
            <span>2. Nueva Propiedad</span>
          </Link>
          <Link
            href="/admin/mercado"
            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-xl transition-all shrink-0"
          >
            <Radar className="w-4 h-4 text-purple-700" />
            <span>3. Inteligencia de Mercado</span>
          </Link>
          <Link
            href="/admin/seo-conversiones"
            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-xl transition-all shrink-0"
          >
            <TrendingUp className="w-4 h-4 text-purple-700" />
            <span>4. SEO & Decisiones</span>
          </Link>
          <Link
            href="/estadisticas-inmobiliarias-san-jose"
            target="_blank"
            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-xl transition-all shrink-0"
          >
            <Flame className="w-4 h-4 text-amber-600" />
            <span>5. Observatorio San José</span>
          </Link>
          <Link
            href="/guia-tasacion-inmobiliaria-san-jose"
            target="_blank"
            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-xl transition-all shrink-0"
          >
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>6. Guías Temáticas</span>
          </Link>
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-xl transition-all shrink-0 ml-auto"
          >
            <Eye className="w-4 h-4 text-slate-500" />
            <span>Ver Web Pública ↗</span>
          </Link>
        </div>

        {/* Header Admin & Action CTA */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-purple-100 shadow-xs">
          <div>
            <div className="flex items-center space-x-2 text-[#E85D04] font-bold text-xs uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Panel de Control & Cockpit Inmobiliario</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Gestión de Propiedades & Leads
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Monitoreá visualizaciones, compartí fichas formateadas a clientes por WhatsApp y gestioná el inventario.
            </p>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={handleMigrateSlugs}
              disabled={isMigratingSlugs}
              className="p-3 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/60 rounded-full transition-all flex items-center justify-center cursor-pointer"
              title="Normalizar y Sincronizar Slugs SEO en Base de Datos"
            >
              <Tag className={`w-4 h-4 text-amber-700 ${isMigratingSlugs ? 'animate-spin text-amber-500' : ''}`} />
            </button>
            <button
              onClick={handleRevalidateCache}
              disabled={isRevalidating}
              className="p-3 bg-purple-50 hover:bg-purple-100 text-[#350A2F] border border-purple-200/60 rounded-full transition-all flex items-center justify-center cursor-pointer"
              title="Purgar Caché Edge (Vercel On-Demand)"
            >
              <Zap className={`w-4 h-4 text-purple-800 ${isRevalidating ? 'animate-bounce text-amber-500' : ''}`} />
            </button>
            <button
              onClick={fetchProperties}
              className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full transition-colors cursor-pointer"
              title="Recargar datos"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            <Link
              href="/admin/nueva"
              className="flex-1 sm:flex-initial bg-[#E85D04] hover:bg-[#FF8500] active:scale-95 text-white font-black px-6 py-3.5 rounded-full shadow-md hover:shadow-orange-500/30 transition-all flex items-center justify-center space-x-2 text-xs sm:text-sm"
            >
              <Plus className="w-5 h-5" />
              <span>Nueva Propiedad</span>
            </Link>
          </div>
        </div>

        {/* Commercial Executive KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase">Total Inmuebles</p>
              <p className="text-2xl font-black text-slate-900">{totalCount}</p>
              <p className="text-[11px] text-slate-500 font-medium">Catálogo activo</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-xl text-[#5E1754]">
              <Building2 className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase">Visitas a la Web</p>
              <p className="text-2xl font-black text-slate-900">{totalViews.toLocaleString('es-UY')}</p>
              <p className="text-[10px] text-slate-500 font-semibold truncate" title={`${totalPropertyViews.toLocaleString('es-UY')} en inmuebles · ${totalPageViews.toLocaleString('es-UY')} en Home y Landings`}>
                {totalPropertyViews.toLocaleString('es-UY')} en inmuebles · {totalPageViews.toLocaleString('es-UY')} en Home/Landings
              </p>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
              <Eye className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase">Leads WhatsApp</p>
              <p className="text-2xl font-black text-emerald-600">{totalWhatsAppClicks.toLocaleString('es-UY')}</p>
              <p className="text-[10px] text-slate-500 font-semibold truncate" title={`${propertyWhatsAppClicks} de inmuebles · ${generalWhatsAppClicks} de contacto general`}>
                {propertyWhatsAppClicks} de inmuebles · {generalWhatsAppClicks} consultas generales
              </p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
              <MessageCircle className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-xs flex items-center justify-between">
            <div className="min-w-0 pr-2">
              <p className="text-xs text-slate-400 font-bold uppercase">Más Consultada</p>
              {topProperty ? (
                <div>
                  <p className="text-sm font-black text-slate-900 truncate" title={topProperty.title}>
                    Ref. #{topProperty.codeRef}
                  </p>
                  <p className="text-[11px] font-bold text-amber-600">
                    {topProperty.whatsappClicksCount} clics WhatsApp
                  </p>
                </div>
              ) : (
                <p className="text-xs font-bold text-slate-400">Sin datos aún</p>
              )}
            </div>
            <div className="p-3 bg-amber-50 rounded-xl text-amber-600 flex-shrink-0">
              <Flame className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Desglose de Tráfico Web & Contactos Directos */}
        {telemetry && (
          <div className="bg-gradient-to-r from-[#191024] via-slate-900 to-[#2A0E35] rounded-2xl p-4 sm:p-5 text-white border border-purple-900/60 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
              <div className="flex items-center space-x-2">
                <span className="p-1 rounded-md bg-[#e85d04] text-white">
                  <TrendingUp className="w-3.5 h-3.5" />
                </span>
                <span className="text-xs font-black uppercase tracking-wider text-slate-200">
                  Desglose de Tráfico Web & Contactos Directos (Home, Landings, WhatsApp)
                </span>
              </div>
              <Link
                href="/admin/seo-conversiones"
                className="text-[11px] font-bold text-amber-400 hover:text-amber-300 transition-colors inline-flex items-center space-x-1"
              >
                <span>Ver embudo completo en SEO & Conversiones →</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Visitas Home (Inicio)</p>
                <p className="text-lg font-black text-white">{telemetry.byPageType.home.views.toLocaleString('es-UY')}</p>
                <p className="text-[10px] text-slate-400">Página principal</p>
              </div>

              <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Visitas Landings SEO</p>
                <p className="text-lg font-black text-white">{telemetry.byPageType.landings.views.toLocaleString('es-UY')}</p>
                <p className="text-[10px] text-slate-400">Casas, Alquileres, Tasación</p>
              </div>

              <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                <p className="text-[10px] text-emerald-400 font-bold uppercase">WhatsApp Flotante</p>
                <p className="text-lg font-black text-emerald-400">{telemetry.byButtonPosition.floating || 0} clics</p>
                <p className="text-[10px] text-slate-400">Botón flotante en toda la web</p>
              </div>

              <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                <p className="text-[10px] text-orange-400 font-bold uppercase">WhatsApp Home & Contacto</p>
                <p className="text-lg font-black text-orange-400">
                  {(telemetry.byButtonPosition.contact || 0) + (telemetry.byButtonPosition.valuation || 0) + (telemetry.byButtonPosition.footer || 0)} clics
                </p>
                <p className="text-[10px] text-slate-400">Formulario directo, tasaciones, pie</p>
              </div>
            </div>
          </div>
        )}

        {/* Quick Filter Cockpit Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          
          {/* Row 1: Status & Operation Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-extrabold">
              <span className="text-slate-400 mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" />
                <span>Estado:</span>
              </span>

              {(
                [
                  { key: 'todos', label: 'Todos' },
                  { key: 'venta', label: '🏡 En Venta' },
                  { key: 'alquiler', label: '🔑 Alquiler' },
                  { key: 'disponible', label: '🟢 Disponibles' },
                  { key: 'reservado', label: '🟡 Reservados' },
                  { key: 'vendido', label: '🔴 Vendidos / Alquilados' },
                ] as const
              ).map((pill) => (
                <button
                  key={pill.key}
                  onClick={() => setStatusFilter(pill.key)}
                  className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                    statusFilter === pill.key
                      ? 'bg-[#5E1754] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center space-x-1.5 bg-slate-100 p-1 rounded-xl text-[11px] font-extrabold">
              <button
                onClick={() => setSortBy('recent')}
                className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                  sortBy === 'recent' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Recientes
              </button>
              <button
                onClick={() => setSortBy('whatsapp')}
                className={`px-3 py-1 rounded-lg transition-all flex items-center space-x-1 cursor-pointer ${
                  sortBy === 'whatsapp' ? 'bg-white text-emerald-700 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <MessageCircle className="w-3 h-3 text-emerald-600" />
                <span>Más Consultadas</span>
              </button>
              <button
                onClick={() => setSortBy('views')}
                className={`px-3 py-1 rounded-lg transition-all flex items-center space-x-1 cursor-pointer ${
                  sortBy === 'views' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Eye className="w-3 h-3 text-blue-600" />
                <span>Más Vistas</span>
              </button>
            </div>
          </div>

          {/* Row 2: Category Selector + Search Input */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold w-full sm:w-auto">
              <span className="text-slate-400 mr-1">Categoría:</span>
              {[
                { key: 'todos', label: 'Todas' },
                { key: 'casa', label: 'Casas' },
                { key: 'apartamento', label: 'Apartamentos' },
                { key: 'terreno', label: 'Terrenos' },
                { key: 'chacra', label: 'Chacras' },
                { key: 'local', label: 'Locales' },
                { key: 'deposito', label: 'Depósitos' },
              ].map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setCategoryFilter(cat.key)}
                  className={`px-2.5 py-1 rounded-lg transition-all text-xs cursor-pointer ${
                    categoryFilter === cat.key
                      ? 'bg-purple-100 text-[#5E1754] font-black border border-purple-200'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por ref, título o barrio..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#5E1754]/30"
              />
            </div>
          </div>

        </div>

        {/* Properties Management Table */}
        <div className="bg-white rounded-3xl border border-purple-100 shadow-xs overflow-hidden text-left">
          
          <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center space-x-2">
              <span>Listado de Inmuebles</span>
              <span className="bg-purple-100 text-[#5E1754] text-xs font-black px-2.5 py-0.5 rounded-full">
                {filteredProperties.length}
              </span>
            </h3>

            <div className="flex items-center space-x-2">
              {hasOrderChanged && (
                <button
                  onClick={handleSaveOrder}
                  disabled={isSavingOrder}
                  className="flex items-center space-x-1.5 bg-[#E85D04] hover:bg-[#C2410C] text-white px-3.5 py-1.5 rounded-xl font-extrabold text-xs shadow-md transition-all cursor-pointer animate-pulse"
                >
                  <Save className="w-4 h-4" />
                  <span>{isSavingOrder ? 'Guardando...' : 'Guardar Nuevo Orden'}</span>
                </button>
              )}
              <button
                onClick={handleResetOrder}
                disabled={isSavingOrder}
                className="flex items-center space-x-1.5 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer"
                title="Restablecer todas las propiedades al orden cronológico natural por fecha"
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden sm:inline">Restablecer a Fecha</span>
              </button>
            </div>
          </div>

          {/* Banner de ayuda contextual para Drag & Drop */}
          {isReorderable ? (
            <div className="bg-purple-50/70 border-b border-purple-100 px-6 py-2.5 text-xs text-[#5E1754] font-semibold flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                <GripVertical className="w-4 h-4 text-[#5E1754] shrink-0" />
                <span>
                  <strong>Arrastrar y Soltar activo:</strong> Arrastrá las filas desde el ícono o usá las flechitas para definir qué propiedades van primero en la web pública.
                </span>
              </div>
              {hasOrderChanged && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-orange-100 text-orange-700 border border-orange-200">
                  ● Cambios sin guardar
                </span>
              )}
            </div>
          ) : (
            <div className="bg-slate-50 border-b border-slate-100 px-6 py-2 text-xs text-slate-500 font-medium flex items-center space-x-2">
              <span>💡 Para ordenar la vidriera con Arrastrar y Soltar, seleccioná la vista &ldquo;Recientes&rdquo; y desactivá los filtros.</span>
            </div>
          )}

          {isLoading ? (
            <div className="p-12 text-center text-slate-500 font-bold text-sm flex items-center justify-center space-x-2">
              <RefreshCw className="w-5 h-5 animate-spin text-[#5E1754]" />
              <span>Cargando propiedades desde la base de datos...</span>
            </div>
          ) : filteredProperties.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              <AlertCircle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
              <p className="font-bold text-sm">No se encontraron propiedades que coincidan con los filtros.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[760px]">
                <thead className="bg-slate-50 text-slate-500 uppercase font-extrabold text-[10px] tracking-wider border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-2 sm:px-3 text-center w-16"># Orden</th>
                    <th className="py-3 px-3 sm:px-4">Ref. & Inmueble</th>
                    <th className="py-3 px-2 hidden sm:table-cell">Tipo</th>
                    <th className="py-3 px-2">Precio</th>
                    <th className="py-3 px-2">Métricas</th>
                    <th className="py-3 px-2">Estado</th>
                    <th className="py-3 px-3 text-right">Acciones Comerciales</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredProperties.map((prop, index) => {
                    const categoryLabel = prop.category === 'casa' ? 'Casa'
                      : prop.category === 'apartamento' ? 'Apto'
                      : prop.category === 'terreno' ? 'Terreno'
                      : prop.category === 'chacra' ? 'Chacra'
                      : prop.category === 'local' ? 'Local'
                      : prop.category === 'deposito' ? 'Depósito'
                      : prop.category === 'proyecto' ? 'Proyecto'
                      : prop.category === 'modulo' ? 'Módulo'
                      : 'Inmueble';

                    const views = prop.viewsCount || 0;
                    const waClicks = prop.whatsappClicksCount || 0;
                    const isHighDemand = waClicks >= 3 || (views >= 20 && waClicks >= 2);
                    const isCopied = copiedId === prop.id;

                    return (
                    <tr
                      key={prop.id}
                      draggable={isReorderable}
                      onDragStart={() => handleDragStart(index)}
                      onDragOver={(e) => handleDragOver(e, index)}
                      onDrop={() => handleDrop(index)}
                      onDragEnd={handleDragEnd}
                      className={`transition-colors ${
                        draggedIndex === index
                          ? 'opacity-40 bg-purple-100 border-2 border-dashed border-[#5E1754]'
                          : dragOverIndex === index
                          ? 'bg-amber-100/60 border-t-2 border-[#E85D04]'
                          : 'hover:bg-purple-50/20'
                      }`}
                    >
                      {/* Col 0: Drag Handle & Posición */}
                      <td className="py-3 px-2 sm:px-3 text-center">
                        <div className="flex items-center justify-center space-x-1">
                          {isReorderable ? (
                            <>
                              <div
                                className="p-1 text-slate-400 hover:text-[#5E1754] cursor-grab active:cursor-grabbing rounded hover:bg-purple-100/60 transition-colors"
                                title="Arrastrar y soltar para mover posición"
                              >
                                <GripVertical className="w-4 h-4" />
                              </div>
                              <div className="flex flex-col -space-y-0.5">
                                <button
                                  type="button"
                                  disabled={index === 0}
                                  onClick={() => moveProperty(index, index - 1)}
                                  className="p-0.5 text-slate-400 hover:text-slate-800 disabled:opacity-20 disabled:hover:text-slate-400 cursor-pointer"
                                  title="Subir una posición"
                                >
                                  <ArrowUp className="w-3 h-3" />
                                </button>
                                <button
                                  type="button"
                                  disabled={index === filteredProperties.length - 1}
                                  onClick={() => moveProperty(index, index + 1)}
                                  className="p-0.5 text-slate-400 hover:text-slate-800 disabled:opacity-20 disabled:hover:text-slate-400 cursor-pointer"
                                  title="Bajar una posición"
                                >
                                  <ArrowDown className="w-3 h-3" />
                                </button>
                              </div>
                              <span className="text-[10px] font-bold text-slate-500 font-mono w-4 text-right">
                                {index + 1}
                              </span>
                            </>
                          ) : (
                            <span className="text-[11px] font-bold text-slate-400 font-mono">
                              {index + 1}
                            </span>
                          )}
                        </div>
                      </td>
                      {/* Col 1: Ref + Título + Categoría */}
                      <td className="py-3 px-3 sm:px-4">
                        <div className="flex items-center space-x-2.5">
                          <span className="bg-[#350A2F] text-amber-300 font-extrabold text-[9px] px-2 py-0.5 rounded flex-shrink-0">
                            #{prop.codeRef}
                          </span>
                          <div className="min-w-0">
                            <Link
                              href={`/admin/editar/${prop.id}`}
                              className="font-bold text-slate-900 text-xs truncate max-w-[170px] sm:max-w-[240px] lg:max-w-[300px] block hover:text-[#E85D04] transition-colors"
                              title="Haz clic para editar esta propiedad"
                            >
                              {prop.title}
                            </Link>
                            <p className="text-[10px] text-slate-400 font-medium">
                              {prop.location.neighborhood} · <span className="text-[#5E1754] font-bold">{prop.operation.toUpperCase()}</span> · <span className="sm:hidden">{categoryLabel}</span>
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Col 2: Categoría */}
                      <td className="py-3 px-2 hidden sm:table-cell">
                        <span className="text-[10px] font-bold uppercase text-slate-600 bg-slate-100 px-2 py-1 rounded-full">
                          {categoryLabel}
                        </span>
                      </td>

                      {/* Col 3: Precio */}
                      <td className="py-3 px-2 font-extrabold text-[#5E1754] text-xs whitespace-nowrap">
                        {prop.price.priceMode === 'consultar' || prop.price.amount === 0 ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-black text-purple-800 bg-purple-100/80 px-2 py-0.5 rounded-md border border-purple-200">
                            💬 Consultar
                          </span>
                        ) : prop.price.priceMode === 'reservado' ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-black text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                            🔒 Reservado
                          </span>
                        ) : prop.price.priceMode === 'desde' ? (
                          <span>
                            <span className="text-[10px] text-slate-500 font-bold mr-1">Desde</span>
                            {prop.price.currency} {prop.price.currency === 'UYU' ? '$ ' : ''}{prop.price.amount.toLocaleString('es-UY')}
                          </span>
                        ) : (
                          <span>
                            {prop.price.currency} {prop.price.currency === 'UYU' ? '$ ' : ''}{prop.price.amount.toLocaleString('es-UY')}
                          </span>
                        )}
                      </td>

                      {/* Col 4: Rendimiento Comercial & Badges */}
                      <td className="py-3 px-2 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <span className="inline-flex items-center space-x-1 text-[11px] font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg" title="Fichas vistas por usuarios">
                            <Eye className="w-3.5 h-3.5 text-blue-500" />
                            <span>{views}</span>
                          </span>

                          <span className="inline-flex items-center space-x-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg" title="Consultas a WhatsApp recibidas">
                            <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{waClicks}</span>
                          </span>

                          {isHighDemand && (
                            <span className="inline-flex items-center space-x-1 text-[10px] font-black text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full" title="Propiedad con alta tracción comercial">
                              <Flame className="w-3 h-3 text-amber-500 animate-pulse" />
                              <span>Hot</span>
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Col 5: Estado (En Vivo) */}
                      <td className="py-3 px-2">
                        <select
                          value={prop.status}
                          disabled={updatingId === prop.id}
                          onChange={(e) => handleStatusChange(prop.id, prop.codeRef, e.target.value as PropertyStatus)}
                          className={`text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full border cursor-pointer focus:outline-none transition-all ${
                            prop.status === 'disponible'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : prop.status === 'nuevo'
                              ? 'bg-blue-50 text-blue-800 border-blue-200'
                              : prop.status === 'reservado'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : prop.status === 'vendido'
                              ? 'bg-slate-200 text-slate-700 border-slate-300'
                              : prop.status === 'alquilado'
                              ? 'bg-purple-100 text-purple-900 border-purple-200'
                              : 'bg-orange-50 text-orange-800 border-orange-200'
                          }`}
                        >
                          <option value="disponible">🟢 Disponible</option>
                          <option value="nuevo">🔵 Nuevo</option>
                          <option value="reservado">🟡 Reservado</option>
                          <option value="vendido">🔴 Vendido</option>
                          <option value="alquilado">🟣 Alquilado</option>
                          <option value="oportunidad">🟠 Oportunidad</option>
                        </select>
                      </td>

                      {/* Col 6: Acciones */}
                      <td className="py-3 px-3 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end space-x-1.5">
                          
                          {/* WhatsApp Snippet Quick Copy */}
                          <button
                            onClick={() => handleCopyWhatsAppSnippet(prop)}
                            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                              isCopied
                                ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                                : 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border-emerald-200'
                            }`}
                            title="Copiar ficha lista para enviar por WhatsApp"
                          >
                            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Share2 className="w-3.5 h-3.5" />}
                          </button>

                          {/* Publicador Express Google Maps & Redes */}
                          <button
                            onClick={() => setSelectedSocialProperty(prop)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-black bg-gradient-to-r from-purple-500/15 to-fuchsia-500/15 text-[#5E1754] hover:bg-[#5E1754] hover:text-white border border-purple-500/30 rounded-lg transition-all cursor-pointer shadow-xs"
                            title="Publicador Express para Google Maps & Redes Sociales"
                          >
                            <MapPin className="w-3.5 h-3.5 text-[#5E1754] group-hover:text-white" />
                            <span>Google & Redes</span>
                          </button>

                          {/* Generador de Ficha JPG HD */}
                          <button
                            onClick={() => setSelectedFlyerProperty(prop)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-black bg-gradient-to-r from-orange-500/15 to-amber-500/15 text-[#E85D04] hover:bg-[#E85D04] hover:text-white border border-orange-500/30 rounded-lg transition-all cursor-pointer shadow-xs"
                            title="Generar Ficha Gráfica JPG para Redes"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-[#E85D04] group-hover:text-white" />
                            <span>Ficha JPG</span>
                          </button>

                          <Link
                            href={`/propiedad/${prop.slug}`}
                            target="_blank"
                            className="p-1.5 text-slate-500 hover:text-[#5E1754] hover:bg-purple-100/60 rounded-lg transition-colors"
                            title="Ver ficha pública en vivo"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </Link>

                          <Link
                            href={`/admin/editar/${prop.id}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold bg-[#5E1754]/10 text-[#5E1754] hover:bg-[#5E1754] hover:text-white rounded-lg transition-all"
                            title="Editar propiedad"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Editar</span>
                          </Link>

                          <button
                            onClick={() => handleDelete(prop.id, prop.codeRef)}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            title="Eliminar propiedad"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </main>

      {/* MODAL GENERADOR DE FICHAS JPG */}
      {selectedFlyerProperty && (
        <FlyerGeneratorModal
          property={selectedFlyerProperty}
          isOpen={Boolean(selectedFlyerProperty)}
          onClose={() => setSelectedFlyerProperty(null)}
        />
      )}

      {/* MODAL PUBLICADOR EXPRESS GOOGLE MAPS & REDES */}
      {selectedSocialProperty && (
        <SocialPublisherModal
          property={selectedSocialProperty}
          isOpen={Boolean(selectedSocialProperty)}
          onClose={() => setSelectedSocialProperty(null)}
        />
      )}

      <Footer />
    </div>
  );
}

