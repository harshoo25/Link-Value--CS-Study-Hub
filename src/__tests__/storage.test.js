import { getDefaultResources, getStoredResources } from '../utils/storage';

const ROADMAP_RESOURCE = {
  id: 'legacy-roadmap',
  title: 'Legacy roadmap module',
  category: 'Learning Roadmap'
};
const CUSTOM_RESOURCE = {
  id: 'custom-resource',
  title: 'Custom resource',
  category: 'Core CS'
};

describe('resource storage after removing the learning roadmap category', () => {
  beforeEach(() => localStorage.clear());

  it('removes roadmap items from existing saved resources and preserves other resources', () => {
    localStorage.setItem(
      'linkvalue_resources_v5',
      JSON.stringify([ROADMAP_RESOURCE, CUSTOM_RESOURCE])
    );

    expect(getStoredResources()).toEqual([CUSTOM_RESOURCE]);
    expect(JSON.parse(localStorage.getItem('linkvalue_resources_v5'))).toEqual([CUSTOM_RESOURCE]);
  });

  it('does not re-add roadmap resources when migrating older saved data', () => {
    localStorage.setItem(
      'linkvalue_resources_v4',
      JSON.stringify([ROADMAP_RESOURCE, CUSTOM_RESOURCE])
    );

    expect(getStoredResources()).toEqual([CUSTOM_RESOURCE]);
    expect(JSON.parse(localStorage.getItem('linkvalue_resources_v5'))).toEqual([CUSTOM_RESOURCE]);
  });

  it('does not include roadmap resources in reset defaults', () => {
    expect(getDefaultResources().some((resource) => resource.category === 'Learning Roadmap')).toBe(false);
  });
});
