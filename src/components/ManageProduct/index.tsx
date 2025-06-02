import './styles.css';

import {CreateProduct as CreateProductBlock} from '@nodeblocks/frontend-create-product-block';
import React from 'react';

import {ProductManagePageResultData} from '../../container/productManage/types';
import {CreateProduct} from '../../types/product';
import {WarningModal} from '../../ui-kit/WarningModal';
import {AdditionalInfoBlock, BasicInfoBlock, MainInfoBlock} from './blocks';

export type ProductCreateProps = ProductManagePageResultData;

export const ManageProduct = ({
  categories,
  attributes,
  onSubmit,
  onDeleteAttachment,
  onRejectAttachment,
  configData,
  onFormChange,
  categoriesOptions,
  attributeItemOptions,
  errors,
  onAtachmentModalOpen,
  onAtachmentModalClose,
  isModalOpen,
  hasEmptyRequiredFields,
  isFormValid,
  getActiveCategorySkills,
  extractSkills,
  onUploadAttachment,
}: ProductCreateProps) => {
  return (
    <React.Fragment>
      <CreateProductBlock
        categoryOptions={categoriesOptions}
        onChange={(_, getValues) => onFormChange(getValues())}
        defaultData={configData}
        onUploadAttachment={onUploadAttachment}
        onClearAttachment={onDeleteAttachment}
        onRejectAttachment={onRejectAttachment}
        onSubmit={async forms => {
          const data = {
            ...configData,
            ...forms,
          };

          // since the checkbox are not controlled, we need to prepare the skills for the submit
          // by removing skills that are not in the valid group
          const skills = getActiveCategorySkills(extractSkills(data), categories, attributes, data.categoryId);

          const obj = {
            name: data.name,
            categoryId: data.categoryId,
            description: data.description,
            additionalInformation: data.additionalInformation,
            attributes: [
              {
                attributeId: attributes?.[0]?.id,
                value: skills,
              },
            ],
            addressLine1: data.address1,
            addressLine2: data.address2,
            customFields: {
              contract_months: Number(data.contract_months),
              position_requirements: data.position_requirements,
              supports_remote_work: data.supports_remote_work,
              work_compensation: data.work_compensation,
              work_start_time: data.work_start_time,
              work_end_time: data.work_end_time,
              compensation_amount: data.compensation_amount,
              compensation_type: data.compensation_type,
            },
            imageIds: configData.image?.id ? [configData.image?.id] : [],
          } as CreateProduct;

          await onSubmit(obj);
        }}
      >
        {({defaultBlocks, defaultBlockOrder}) => {
          return {
            blockOrder: defaultBlockOrder,
            blocks: {
              ...defaultBlocks,
              mainInfo: (
                <MainInfoBlock
                  isUploading={false}
                  handleDeleteAttachment={onAtachmentModalOpen}
                  handleUploadAttachment={onUploadAttachment}
                  errors={errors}
                />
              ),
              basicInfo: <BasicInfoBlock configData={configData} errors={errors} skills={attributeItemOptions || []} />,
              additionalInfo: <AdditionalInfoBlock errors={errors} />,
              actions: (
                <CreateProductBlock.Actions>
                  {({defaultBlockOrder, defaultBlocks}) => {
                    return {
                      blockOrder: defaultBlockOrder,
                      blocks: {
                        ...defaultBlocks,
                        submitButton: {
                          ...defaultBlocks.submitButton,
                          props: {
                            isDisabled: hasEmptyRequiredFields || !isFormValid,
                            icon: 'task_alt',
                            fill: 'fill',
                            type: 'submit',
                            children: '保存',
                          },
                        },
                      },
                    };
                  }}
                </CreateProductBlock.Actions>
              ),
            },
          };
        }}
      </CreateProductBlock>
      {isModalOpen && (
        <WarningModal
          onClose={onAtachmentModalClose}
          onSubmit={onDeleteAttachment}
          title="画像を削除しますか?"
          label="削除"
          color="danger"
        />
      )}
    </React.Fragment>
  );
};
