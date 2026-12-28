// React
import ListModal from 'javascript/components/list-modal';
import Modal from 'javascript/components/modal';
// Components
import PageLoader from 'javascript/components/page-loader';
import { Localisation } from 'javascript/config/features';
import modelData from 'javascript/models';
import compose from 'javascript/utils/compose';
import blocks from 'javascript/views/blocks';
import React from 'react';
import Meta from 'react-document-meta';
import withQuery from 'javascript/utils/withQuery'

class Home extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      modal: () => { }
    }
  }

  addToList(resource) {
    return function() {
      this.setState(() => ({
        modal: () => (
          <Modal delay={500} ref="modal" customContent={true} modifiers={['custom-content']}>
            <ListModal resource={resource} closeEvent={this.unsetModal} user={this.props.user} />
          </Modal>
        )
      }))
      return false
    }
  }

  render() {
    const { pageLoadState, resource = {} } = this.props;
    return (
      <Meta
        title={resource['meta-datum'] && resource['meta-datum'].title || resource.title}
        meta={{
          description: resource['meta-datum'] && resource['meta-datum'].description || '',
          keywords: resource['meta-datum'] && resource['meta-datum'].keywords || ''
        }}>

        <PageLoader {...pageLoadState}>
          <main>
            <div className="fade-on-load">
              {(resource['content-blocks'] || []).map((block) => {
                const bgImage = block.bgImage ? resource['page-images'].find(i => i.id === block.bgImage.id) : null
                return (

                  /* #region  ae | banijay | cineflix | demo | drg | itv | keshet | rtv | sky */
                  <section key={block.id} className={[block.type !== 'banner-carousel' && 'content-block', block.type, block.background].join(' content-block--')} style={block.background === 'image' && bgImage ? {
                    backgroundImage: `url(${bgImage.file.url.replace('.net/', '.net/1600x600/')})`,
                    /* #region  itv */
                    backgroundSize: 'cover'
                    /* #endregion */
                  } : null}>
                  /* #endregion */</section>
                  /* #region  amc */
                  <section key={block.id} className={[block.type !== 'banner-carousel' && 'content-block', block.type, block.background, block.fullWidth && 'full'].join(' content-block--')} style={block.background === 'image' && bgImage ? {
                    backgroundImage: `url(${bgImage.file.url.replace('.net/', '.net/1600x600/')})`
                  } : null}>
                  /* #endregion */ </section>
                  /* #region  all3 */
                  <section key={block.id} className={[block.type !== 'banner-carousel' && 'content-block', block.type, block.background].join(' content-block--')} >
                    {block.background === 'image' && bgImage && (
                      <img className="content-block__bg-image" src={bgImage.file.url.replace('.net/', '.net/1600x600/')} />
                    )}
                  /* #endregion */
                    <div className={(block.type !== 'html-markup' && block.type !== 'banner-carousel' && block.type !== 'promo-carousel' && block.type !== 'text-and-items' && block.type !== 'related-pages') ? 'container' : 'content-block__inner'}>
                      {blocks(block, {
                        'page-images': resource['page-images']
                      }, { user: this.props.user, addToList: this.addToList })}
                    </div>
                  </section>
                )
              })}

            </div>

            /* #region  ae | all3 | banijay | cineflix | demo | drg | itv | keshet | rtv | sky */
            {this.state.modal()}
            /* #endregion */
          </main>
        </PageLoader>
      </Meta>
    )
  }
}

export default compose(
  withQuery({
    makeQuery: (api) => {
      api.define('page', modelData.pages)
      api.define('collection', modelData.collections)
      api.define('page-image', modelData.pageImages)
      api.define('content-position', modelData.contentPositions)
      api.define('meta-datum', modelData.metaData)
      return api.findAll('pages', {
        include: 'page-images,meta-datum',
        fields: {
          'page-images': 'file,filename',
          'pages': 'content-blocks,page-images,meta-datum',
          'meta-datums': 'title,keywords,description'
        },
        filter: {
          slug: Localisation.home.lower
        }
      })
    },
    mapStateToProps: ({ data, loaded, errored}) => ({ resource: data ? data[0] : undefined, pageLoadState: { loaded, errored} })
  }),
)(Home)