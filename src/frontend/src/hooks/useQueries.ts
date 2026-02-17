import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Category, Article, SiteSettings, AffiliateResource, UserProfile } from '../backend';
import { ExternalBlob } from '../backend';

// Public queries
export function useGetCategories() {
  const { actor, isFetching } = useActor();

  return useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPublishedArticles() {
  const { actor, isFetching } = useActor();

  return useQuery<Article[]>({
    queryKey: ['publishedArticles'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPublishedArticles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetArticleBySlug(slug: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Article | null>({
    queryKey: ['article', slug],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getArticleBySlug(slug);
    },
    enabled: !!actor && !isFetching && !!slug,
  });
}

export function useGetSiteSettings() {
  const { actor, isFetching } = useActor();

  return useQuery<SiteSettings>({
    queryKey: ['siteSettings'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getSiteSettings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAffiliateResources() {
  const { actor, isFetching } = useActor();

  return useQuery<AffiliateResource[]>({
    queryKey: ['affiliateResources'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAffiliateResources();
    },
    enabled: !!actor && !isFetching,
  });
}

// User profile queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Admin queries
export function useGetAllArticles() {
  const { actor, isFetching } = useActor();

  return useQuery<Article[]>({
    queryKey: ['allArticles'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllArticles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isCallerAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// Admin mutations
export function useCreateCategory() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, slug }: { name: string; slug: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createCategory(name, slug);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
}

export function useUpdateCategory() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, name, slug }: { id: bigint; name: string; slug: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateCategory(id, name, slug);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
}

export function useDeleteCategory() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteCategory(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
}

export function useCreateArticle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      title: string;
      slug: string;
      coverImage: ExternalBlob | null;
      excerpt: string;
      body: string[];
      tags: string[];
      authorName: string;
      categoryId: bigint;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createArticle(
        params.title,
        params.slug,
        params.coverImage,
        params.excerpt,
        params.body,
        params.tags,
        params.authorName,
        params.categoryId
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allArticles'] });
      queryClient.invalidateQueries({ queryKey: ['publishedArticles'] });
    },
  });
}

export function useUpdateArticle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      id: bigint;
      title: string;
      slug: string;
      coverImage: ExternalBlob | null;
      excerpt: string;
      body: string[];
      tags: string[];
      authorName: string;
      categoryId: bigint;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateArticle(
        params.id,
        params.title,
        params.slug,
        params.coverImage,
        params.excerpt,
        params.body,
        params.tags,
        params.authorName,
        params.categoryId
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allArticles'] });
      queryClient.invalidateQueries({ queryKey: ['publishedArticles'] });
      queryClient.invalidateQueries({ queryKey: ['article'] });
    },
  });
}

export function usePublishArticle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.publishArticle(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allArticles'] });
      queryClient.invalidateQueries({ queryKey: ['publishedArticles'] });
    },
  });
}

export function useUnpublishArticle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.unpublishArticle(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allArticles'] });
      queryClient.invalidateQueries({ queryKey: ['publishedArticles'] });
    },
  });
}

export function useDeleteArticle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteArticle(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allArticles'] });
      queryClient.invalidateQueries({ queryKey: ['publishedArticles'] });
    },
  });
}

export function useUpdateSiteSettings() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (settings: Omit<SiteSettings, 'adPlacements'> & { adPlacements: any }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateSiteSettings(
        settings.siteTitle,
        settings.adsensePublisherId || null,
        settings.adPlacements,
        settings.sponsorshipPageContent,
        settings.donationsPageContent,
        settings.aboutPageContent,
        settings.contactPageContent,
        settings.privacyPolicyContent,
        settings.termsOfUseContent,
        settings.medicalDisclaimerContent
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['siteSettings'] });
    },
  });
}

export function useCreateAffiliateResource() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      title: string;
      url: string;
      description: string;
      disclosure: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createAffiliateResource(
        params.title,
        params.url,
        params.description,
        params.disclosure
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['affiliateResources'] });
    },
  });
}

export function useUpdateAffiliateResource() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      id: bigint;
      title: string;
      url: string;
      description: string;
      disclosure: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateAffiliateResource(
        params.id,
        params.title,
        params.url,
        params.description,
        params.disclosure
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['affiliateResources'] });
    },
  });
}

export function useDeleteAffiliateResource() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteAffiliateResource(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['affiliateResources'] });
    },
  });
}

export function useInitialize() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.initialize();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
}
